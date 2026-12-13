import mongoose from 'mongoose';
import { Product } from './product.model';
import { Merchant } from '../merchant/merchant.model';
import { Category } from '../category/category.model';
import { AppError } from '../../helpers/globalErrorHandler';
import { calculatePagination, IPaginationOptions } from '../../helpers/pagination';
import { deleteMultipleCloudinary, extractPublicIdFromUrl } from '../../helpers/cloudinary';

export interface IProductFilterParams extends IPaginationOptions {
  category?: string;
  merchant?: string;
  district?: string;
  division?: string;
  minPrice?: number;
  maxPrice?: number;
  stockStatus?: string;
  condition?: string;
  verifiedOnly?: string;
  isNegotiable?: string;
  isFeatured?: string;
  moderationStatus?: string;
  search?: string;
}

const getAllProducts = async (filters: IProductFilterParams) => {
  const pagination = calculatePagination(filters);
  const query: any = {};

  if (filters.moderationStatus && filters.moderationStatus !== 'all') {
    query.moderationStatus = filters.moderationStatus;
  } else if (!filters.moderationStatus) {
    query.moderationStatus = 'approved';
    query.stockStatus = { $ne: 'out_of_stock' };
  }

  if (filters.search) {
    query.$or = [
      { title: { $regex: filters.search, $options: 'i' } },
      { description: { $regex: filters.search, $options: 'i' } },
    ];
  }

  if (filters.category) {
    if (mongoose.Types.ObjectId.isValid(filters.category)) {
      query.categoryId = filters.category;
    } else {
      const foundCategory = await Category.findOne({
        $or: [
          { slug: filters.category },
          { slug: { $regex: filters.category, $options: 'i' } },
          { 'name.en': { $regex: new RegExp(`^${filters.category}$`, 'i') } },
          { 'name.bn': filters.category },
        ],
      });
      if (foundCategory) {
        query.categoryId = foundCategory._id;
      }
    }
  }

  if (filters.merchant) {
    query.merchantId = filters.merchant;
  }

  if (filters.stockStatus && filters.stockStatus !== 'all') {
    query.stockStatus = filters.stockStatus;
  }

  if (filters.condition && filters.condition !== 'all') {
    query.condition = filters.condition;
  }

  if (filters.isNegotiable === 'true') {
    query.isNegotiable = true;
  }

  if (filters.isFeatured === 'true') {
    query.isFeatured = true;
  }

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    query.price = {};
    if (filters.minPrice !== undefined) query.price.$gte = Number(filters.minPrice);
    if (filters.maxPrice !== undefined) query.price.$lte = Number(filters.maxPrice);
  }

  // Location or Verified Merchant filter requires joining/filtering merchants
  if (filters.district || filters.division || filters.verifiedOnly === 'true') {
    const merchantMatch: any = { accountStatus: 'active' };
    if (filters.district) merchantMatch['address.district'] = { $regex: `^${filters.district}$`, $options: 'i' };
    if (filters.division) merchantMatch['address.division'] = { $regex: `^${filters.division}$`, $options: 'i' };
    if (filters.verifiedOnly === 'true') {
      merchantMatch.verificationStatus = { $in: ['basic_verified', 'enhanced_verified'] };
    }

    const matchingMerchants = await Merchant.find(merchantMatch).select('_id');
    const merchantIds = matchingMerchants.map((m) => m._id);
    query.merchantId = { $in: merchantIds };
  }

  const sortCriteria: any = {};
  if (filters.sortBy === 'price') {
    sortCriteria.price = filters.sortOrder === 'asc' ? 1 : -1;
  } else if (filters.sortBy === 'popular') {
    sortCriteria.viewCount = filters.sortOrder === 'asc' ? 1 : -1;
  } else if (filters.sortBy === 'title') {
    sortCriteria.title = filters.sortOrder === 'asc' ? 1 : -1;
  } else if (filters.sortBy === 'oldest') {
    sortCriteria.createdAt = 1;
  } else if (filters.sortBy === 'newest') {
    sortCriteria.createdAt = -1;
  } else {
    // Default: Sponsored first, then newest
    if (filters.moderationStatus) {
      sortCriteria.createdAt = filters.sortOrder === 'asc' ? 1 : -1;
    } else {
      sortCriteria.isSponsored = -1;
      sortCriteria.createdAt = -1;
    }
  }

  const [products, total] = await Promise.all([
    Product.find(query)
      .populate('merchantId', 'businessName slug address verificationStatus verificationBadges publicContactMethods')
      .populate('categoryId', 'name slug icon')
      .sort(sortCriteria)
      .skip(pagination.skip)
      .limit(pagination.limit),
    Product.countDocuments(query),
  ]);

  return {
    products,
    meta: {
      page: pagination.page,
      limit: pagination.limit,
      total,
      totalPages: Math.ceil(total / pagination.limit),
    },
  };
};

const getProductBySlug = async (slug: string) => {
  const product = await Product.findOne({ slug: slug.toLowerCase() })
    .populate('merchantId', 'businessName slug tagline address verificationStatus verificationBadges publicContactMethods stats')
    .populate('categoryId', 'name slug icon');

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  // Increment view count asynchronously
  Product.updateOne({ _id: product._id }, { $inc: { viewCount: 1 } }).exec();

  return product;
};

const getMerchantProducts = async (merchantId: string, options: any) => {
  const pagination = calculatePagination(options);
  const query: any = { merchantId };

  if (options.search) {
    query.$or = [
      { title: { $regex: options.search, $options: 'i' } },
      { description: { $regex: options.search, $options: 'i' } },
    ];
  }
  if (options.stockStatus && options.stockStatus !== 'all') {
    query.stockStatus = options.stockStatus;
  }
  if (options.moderationStatus && options.moderationStatus !== 'all') {
    query.moderationStatus = options.moderationStatus;
  }
  if (options.categoryId && options.categoryId !== 'all') {
    query.categoryId = options.categoryId;
  }

  const sortCriteria: any = {};
  if (options.sortBy === 'price') {
    sortCriteria.price = options.sortOrder === 'asc' ? 1 : -1;
  } else if (options.sortBy === 'title') {
    sortCriteria.title = options.sortOrder === 'asc' ? 1 : -1;
  } else if (options.sortBy === 'popular') {
    sortCriteria.viewCount = options.sortOrder === 'asc' ? 1 : -1;
  } else if (options.sortBy === 'oldest') {
    sortCriteria.createdAt = 1;
  } else {
    sortCriteria.createdAt = options.sortOrder === 'asc' ? 1 : -1;
  }

  const [products, total] = await Promise.all([
    Product.find(query)
      .populate('categoryId', 'name slug')
      .sort(sortCriteria)
      .skip(pagination.skip)
      .limit(pagination.limit),
    Product.countDocuments(query),
  ]);

  return {
    products,
    meta: {
      page: pagination.page,
      limit: pagination.limit,
      total,
      totalPages: Math.ceil(total / pagination.limit),
    },
  };
};

const createProduct = async (merchantId: string, payload: any) => {
  const merchant = await Merchant.findById(merchantId);
  if (!merchant) {
    throw new AppError('Merchant profile not found', 404);
  }

  const product = new Product({
    ...payload,
    merchantId,
    moderationStatus: 'approved',
  });

  await product.save();

  // Increment merchant total products count
  await Merchant.updateOne({ _id: merchantId }, { $inc: { 'stats.totalProducts': 1 } });

  return product;
};

const updateProduct = async (merchantId: string, productId: string, payload: any) => {
  const product = await Product.findById(productId);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  // IDOR Protection: verify merchant ownership
  if (product.merchantId.toString() !== merchantId.toString()) {
    throw new AppError('Forbidden: You can only edit your own products', 403);
  }

  // Handle Cloudinary image cleanup if images list is updated
  if (payload.images && Array.isArray(payload.images)) {
    const incomingIds = new Set(
      payload.images
        .map((img: any) => (typeof img === 'object' && img.public_id ? img.public_id : extractPublicIdFromUrl(typeof img === 'string' ? img : img.secure_url)))
        .filter((id: any): id is string => Boolean(id))
    );
    const incomingUrls = new Set(
      payload.images.map((img: any) => (typeof img === 'string' ? img : img.secure_url)).filter(Boolean)
    );

    const imagesToDelete: string[] = [];
    if (product.images && Array.isArray(product.images)) {
      for (const oldImg of product.images) {
        const oldId = oldImg.public_id || extractPublicIdFromUrl(oldImg.secure_url);
        const oldUrl = oldImg.secure_url;
        if (oldId && !incomingIds.has(oldId) && !incomingUrls.has(oldUrl)) {
          imagesToDelete.push(oldId);
        }
      }
    }

    if (imagesToDelete.length > 0) {
      deleteMultipleCloudinary(imagesToDelete, 'image').catch((err) =>
        console.error('Failed to delete old product images from Cloudinary:', err)
      );
    }
  }

  delete payload.merchantId;
  delete payload._id;
  delete payload.viewCount;
  delete payload.inquiryCount;

  Object.assign(product, payload);
  await product.save();

  return product;
};

const deleteProduct = async (merchantId: string, productId: string) => {
  const product = await Product.findById(productId);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  // IDOR Protection: verify merchant ownership
  if (product.merchantId.toString() !== merchantId.toString()) {
    throw new AppError('Forbidden: You can only delete your own products', 403);
  }

  // Delete all product images from Cloudinary
  if (product.images && Array.isArray(product.images) && product.images.length > 0) {
    const idsToDelete = product.images
      .map((img: any) => img.public_id || extractPublicIdFromUrl(img.secure_url))
      .filter((id: string | null): id is string => Boolean(id));
    if (idsToDelete.length > 0) {
      deleteMultipleCloudinary(idsToDelete, 'image').catch((err) =>
        console.error('Failed to delete product images on deletion:', err)
      );
    }
  }

  await Product.deleteOne({ _id: productId });
  await Merchant.updateOne({ _id: merchantId }, { $inc: { 'stats.totalProducts': -1 } });

  return { success: true };
};

const moderateProduct = async (productId: string, moderationStatus: string) => {
  const product = await Product.findById(productId);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  product.moderationStatus = moderationStatus as any;
  await product.save();

  return product;
};

const recordImpressions = async (productIds: string[]) => {
  if (!Array.isArray(productIds) || productIds.length === 0) {
    return { recorded: 0 };
  }

  const validIds = Array.from(new Set(productIds)).filter((id: string) =>
    mongoose.Types.ObjectId.isValid(id)
  );

  if (validIds.length === 0) {
    return { recorded: 0 };
  }

  const result = await Product.updateMany(
    { _id: { $in: validIds } },
    { $inc: { impressionCount: 1 } }
  );

  return { recorded: result.modifiedCount };
};

const voteProduct = async (productId: string, userId: string, voteType: 'up' | 'down') => {
  const product = await Product.findById(productId);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  const uIdStr = userId.toString();
  if (!product.upvotedBy) product.upvotedBy = [];
  if (!product.downvotedBy) product.downvotedBy = [];

  const upIndex = product.upvotedBy.findIndex((id) => id.toString() === uIdStr);
  const downIndex = product.downvotedBy.findIndex((id) => id.toString() === uIdStr);

  if (voteType === 'up') {
    if (upIndex > -1) {
      // Toggle off upvote
      product.upvotedBy.splice(upIndex, 1);
    } else {
      product.upvotedBy.push(new mongoose.Types.ObjectId(userId) as any);
      if (downIndex > -1) {
        product.downvotedBy.splice(downIndex, 1);
      }
    }
  } else if (voteType === 'down') {
    if (downIndex > -1) {
      // Toggle off downvote
      product.downvotedBy.splice(downIndex, 1);
    } else {
      product.downvotedBy.push(new mongoose.Types.ObjectId(userId) as any);
      if (upIndex > -1) {
        product.upvotedBy.splice(upIndex, 1);
      }
    }
  }

  product.upvotes = product.upvotedBy.length;
  product.downvotes = product.downvotedBy.length;

  await product.save();

  return {
    upvotes: product.upvotes,
    downvotes: product.downvotes,
    userVote: product.upvotedBy.some((id) => id.toString() === uIdStr)
      ? 'up'
      : product.downvotedBy.some((id) => id.toString() === uIdStr)
      ? 'down'
      : null,
  };
};

export const ProductService = {
  getAllProducts,
  getProductBySlug,
  getMerchantProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  moderateProduct,
  recordImpressions,
  voteProduct,
};

