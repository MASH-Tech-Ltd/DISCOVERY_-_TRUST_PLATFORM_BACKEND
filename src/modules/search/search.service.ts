import mongoose from 'mongoose';
import { SearchDictionary, UnknownSearchTerm } from './search.model';
import { Product } from '../product/product.model';
import { Merchant } from '../merchant/merchant.model';
import { Category } from '../category/category.model';
import { expandQueryTerms, normalizeSearchText } from './search.normalizer';
import { calculatePagination, IPaginationOptions } from '../../helpers/pagination';
import { AppError } from '../../helpers/globalErrorHandler';

export interface ISearchFilterParams extends IPaginationOptions {
  q?: string;
  category?: string;
  district?: string;
  division?: string;
  minPrice?: number;
  maxPrice?: number;
  stockStatus?: string;
  verifiedOnly?: boolean;
  sort?: string;
}

const recordUnknownTerm = async (query: string, normalized: string) => {
  if (!normalized || normalized.length < 2) return;

  try {
    await UnknownSearchTerm.findOneAndUpdate(
      { normalizedTerm: normalized },
      {
        $inc: { hitCount: 1 },
        $addToSet: { originalQueries: query },
        $set: { lastSearchedAt: new Date() },
      },
      { upsert: true, new: true }
    );
  } catch (err) {
    console.error('Failed to record unknown search term:', err);
  }
};

const executeSearch = async (params: ISearchFilterParams) => {
  const pagination = calculatePagination(params);
  const rawQuery = params.q?.trim() || '';

  const query: any = { 
    moderationStatus: 'approved',
    stockStatus: { $ne: 'out_of_stock' },
  };

  let expansion = null;
  if (rawQuery) {
    expansion = expandQueryTerms(rawQuery);

    // Look up dynamic database dictionary for additional synonyms
    const dbSynonyms = await SearchDictionary.find({
      isActive: true,
      $or: [
        { normalizedTerm: expansion.normalized },
        { banglaTerms: { $in: expansion.tokens } },
        { englishTerms: { $in: expansion.tokens } },
        { banglishTerms: { $in: expansion.tokens } },
        { synonyms: { $in: expansion.tokens } },
      ],
    }).lean();

    const allTerms = new Set<string>(expansion.expandedTerms);
    for (const dict of dbSynonyms) {
      dict.banglaTerms.forEach((t) => allTerms.add(t));
      dict.englishTerms.forEach((t) => allTerms.add(t));
      dict.banglishTerms.forEach((t) => allTerms.add(t));
      dict.synonyms.forEach((t) => allTerms.add(t));
    }

    const lowerTerms = Array.from(
      new Set(
        Array.from(allTerms)
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean)
      )
    );

    // Use indexed multikey fields (tags, searchTerms.english, searchTerms.banglish) instead of full-collection $regex scans
    query.$or = [
      { tags: { $in: lowerTerms } },
      { 'searchTerms.english': { $in: lowerTerms } },
      { 'searchTerms.banglish': { $in: lowerTerms } },
    ];
  }

  // Dynamic Category Resolution (handles both ObjectId and slug/name)
  if (params.category) {
    if (mongoose.Types.ObjectId.isValid(params.category)) {
      query.categoryId = params.category;
    } else {
      const foundCategory = await Category.findOne({
        $or: [
          { slug: params.category },
          { slug: { $regex: params.category, $options: 'i' } },
          { 'name.en': { $regex: new RegExp(`^${params.category}$`, 'i') } },
          { 'name.bn': params.category },
        ],
      });
      if (foundCategory) {
        query.categoryId = foundCategory._id;
      }
    }
  }

  if (params.stockStatus) {
    query.stockStatus = params.stockStatus;
  }

  if (params.minPrice !== undefined || params.maxPrice !== undefined) {
    query.price = {};
    if (params.minPrice !== undefined) query.price.$gte = Number(params.minPrice);
    if (params.maxPrice !== undefined) query.price.$lte = Number(params.maxPrice);
  }

  // Handle District / Verification filter
  if (params.district || params.division || params.verifiedOnly) {
    const merchantMatch: any = { accountStatus: 'active' };
    if (params.district) merchantMatch['address.district'] = { $regex: `^${params.district}$`, $options: 'i' };
    if (params.division) merchantMatch['address.division'] = { $regex: `^${params.division}$`, $options: 'i' };
    if (params.verifiedOnly) {
      merchantMatch.verificationStatus = { $in: ['basic_verified', 'enhanced_verified'] };
    }

    const matchingMerchants = await Merchant.find(merchantMatch).select('_id');
    const merchantIds = matchingMerchants.map((m) => m._id);
    query.merchantId = { $in: merchantIds };
  }

  // Sorting
  const sortCriteria: any = {};
  if (params.sort === 'price_asc') {
    sortCriteria.price = 1;
  } else if (params.sort === 'price_desc') {
    sortCriteria.price = -1;
  } else if (params.sort === 'popular') {
    sortCriteria.viewCount = -1;
    sortCriteria.inquiryCount = -1;
  } else {
    // Relevance / Newest
    sortCriteria.createdAt = -1;
  }

  // 1. Fetch matching sponsored listings first (first 4 items matching query / category)
  let sponsored: any[] = [];
  if (pagination.page === 1) {
    const sponsoredQuery: any = {
      isSponsored: true,
      moderationStatus: 'approved',
      stockStatus: { $ne: 'out_of_stock' },
    };
    if (query.categoryId) sponsoredQuery.categoryId = query.categoryId;
    if (query.$or) sponsoredQuery.$or = query.$or;
    if (query.merchantId) sponsoredQuery.merchantId = query.merchantId;
    if (query.stockStatus) sponsoredQuery.stockStatus = query.stockStatus;
    if (query.price) sponsoredQuery.price = query.price;

    sponsored = await Product.find(sponsoredQuery)
      .populate('merchantId', 'businessName slug address verificationStatus verificationBadges publicContactMethods')
      .populate('categoryId', 'name slug icon')
      .limit(4)
      .lean();
  }

  // 2. Exclude already displayed sponsored IDs from organic results
  if (sponsored.length > 0) {
    const sponsoredIds = sponsored.map((s) => s._id);
    query._id = { $nin: sponsoredIds };
  }

  let [products, total] = await Promise.all([
    Product.find(query)
      .populate('merchantId', 'businessName slug address verificationStatus verificationBadges publicContactMethods')
      .populate('categoryId', 'name slug icon')
      .sort(sortCriteria)
      .skip(pagination.skip)
      .limit(pagination.limit)
      .lean(),
    Product.countDocuments(query),
  ]);

  // Fast indexed $text fallback if multikey $in returned 0 results (e.g. brand name or title-only keyword)
  if (rawQuery && products.length === 0 && pagination.page === 1) {
    const textQuery: any = { ...query };
    delete textQuery.$or;
    textQuery.$text = { $search: rawQuery };
    const [textProducts, textTotal] = await Promise.all([
      Product.find(textQuery)
        .populate('merchantId', 'businessName slug address verificationStatus verificationBadges publicContactMethods')
        .populate('categoryId', 'name slug icon')
        .sort(sortCriteria)
        .limit(pagination.limit)
        .lean(),
      Product.countDocuments(textQuery),
    ]);
    products = textProducts;
    total = textTotal;
  }

  // Record unknown terms if user searched for something and got 0 results
  if (rawQuery && total === 0 && expansion) {
    recordUnknownTerm(rawQuery, expansion.normalized);
  }

  return {
    results: products,
    sponsored,
    meta: {
      page: pagination.page,
      limit: pagination.limit,
      total,
      totalPages: Math.ceil(total / pagination.limit),
    },
    detectedQuery: expansion
      ? {
          raw: expansion.raw,
          normalized: expansion.normalized,
          isBangla: expansion.isBangla,
          expandedTerms: expansion.expandedTerms,
        }
      : null,
  };
};

const getSuggestions = async (prefix: string) => {
  if (!prefix || prefix.length < 2) return [];

  const normalized = normalizeSearchText(prefix);
  const regex = new RegExp(`^${normalized}`, 'i');

  const [matchingDict, matchingProducts] = await Promise.all([
    SearchDictionary.find({
      isActive: true,
      $or: [
        { normalizedTerm: regex },
        { banglaTerms: { $in: [regex] } },
        { englishTerms: { $in: [regex] } },
        { banglishTerms: { $in: [regex] } },
      ],
    })
      .limit(5)
      .select('normalizedTerm banglaTerms englishTerms banglishTerms'),
    Product.find({
      moderationStatus: 'approved',
      title: { $regex: normalized, $options: 'i' },
    })
      .limit(5)
      .select('title slug price images'),
  ]);

  return {
    terms: matchingDict.map((d) => d.normalizedTerm),
    products: matchingProducts,
  };
};

// Admin dictionary services
const getDictionaryEntries = async (options: IPaginationOptions & { search?: string; sortBy?: string }) => {
  const pagination = calculatePagination(options);
  const query: any = {};
  if (options.search) {
    query.$or = [
      { normalizedTerm: { $regex: options.search, $options: 'i' } },
      { banglaTerms: { $in: [new RegExp(options.search, 'i')] } },
      { englishTerms: { $in: [new RegExp(options.search, 'i')] } },
      { banglishTerms: { $in: [new RegExp(options.search, 'i')] } },
    ];
  }

  const sortCriteria: any = {};
  if (options.sortBy === 'term') {
    sortCriteria.normalizedTerm = options.sortOrder === 'desc' ? -1 : 1;
  } else if (options.sortBy === 'oldest') {
    sortCriteria.createdAt = 1;
  } else {
    sortCriteria.createdAt = options.sortOrder === 'asc' ? 1 : -1;
  }

  const [entries, total] = await Promise.all([
    SearchDictionary.find(query)
      .populate('categoryIds', 'name slug')
      .sort(sortCriteria)
      .skip(pagination.skip)
      .limit(pagination.limit),
    SearchDictionary.countDocuments(query),
  ]);

  return {
    entries,
    meta: {
      page: pagination.page,
      limit: pagination.limit,
      total,
      totalPages: Math.ceil(total / pagination.limit),
    },
  };
};

const upsertDictionaryEntry = async (payload: any, userId?: string) => {
  const normalized = normalizeSearchText(payload.normalizedTerm);

  const existing = await SearchDictionary.findOne({ normalizedTerm: normalized });
  if (existing) {
    Object.assign(existing, payload);
    existing.updatedBy = userId as any;
    await existing.save();
    return existing;
  }

  const entry = new SearchDictionary({
    ...payload,
    normalizedTerm: normalized,
    createdBy: userId,
    updatedBy: userId,
  });

  await entry.save();
  return entry;
};

const getUnknownTerms = async (options: IPaginationOptions & { search?: string; status?: string; sortBy?: string }) => {
  const pagination = calculatePagination(options);
  const query: any = {};
  if (options.status && options.status !== 'all') {
    query.status = options.status;
  }
  if (options.search) {
    query.$or = [
      { rawQuery: { $regex: options.search, $options: 'i' } },
      { normalizedQuery: { $regex: options.search, $options: 'i' } },
    ];
  }

  const sortCriteria: any = {};
  if (options.sortBy === 'newest') {
    sortCriteria.lastSearchedAt = -1;
  } else if (options.sortBy === 'oldest') {
    sortCriteria.lastSearchedAt = 1;
  } else {
    sortCriteria.hitCount = options.sortOrder === 'asc' ? 1 : -1;
  }

  const [terms, total] = await Promise.all([
    UnknownSearchTerm.find(query)
      .sort(sortCriteria)
      .skip(pagination.skip)
      .limit(pagination.limit),
    UnknownSearchTerm.countDocuments(query),
  ]);

  return {
    terms,
    meta: {
      page: pagination.page,
      limit: pagination.limit,
      total,
      totalPages: Math.ceil(total / pagination.limit),
    },
  };
};

const resolveUnknownTerm = async (id: string, status: string, resolvedDictionaryId?: string) => {
  const item = await UnknownSearchTerm.findById(id);
  if (!item) {
    throw new AppError('Unknown search term record not found', 404);
  }

  item.status = status as any;
  if (resolvedDictionaryId) {
    item.resolvedDictionaryId = resolvedDictionaryId as any;
  }

  await item.save();
  return item;
};

export const SearchService = {
  executeSearch,
  getSuggestions,
  getDictionaryEntries,
  upsertDictionaryEntry,
  getUnknownTerms,
  resolveUnknownTerm,
};
