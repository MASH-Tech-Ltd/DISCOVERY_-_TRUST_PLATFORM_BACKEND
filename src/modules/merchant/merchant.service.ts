import slugify from 'slugify';
import { Merchant } from './merchant.model';
import { AppError } from '../../helpers/globalErrorHandler';
import { calculatePagination, IPaginationOptions } from '../../helpers/pagination';
import { deleteCloudinary, extractPublicIdFromUrl } from '../../helpers/cloudinary';

export interface IMerchantFilterParams extends IPaginationOptions {
  search?: string;
  district?: string;
  division?: string;
  category?: string;
  verificationStatus?: string;
  isFeatured?: string;
}

const createMerchant = async (ownerUserId: string, payload: any) => {
  const existing = await Merchant.findOne({ ownerUserId });
  if (existing) {
    throw new AppError('Merchant profile already exists for this user', 400);
  }

  let baseSlug = slugify(payload.businessName || 'merchant', { lower: true, strict: true });
  let slug = baseSlug;
  let counter = 1;
  while (await Merchant.exists({ slug })) {
    slug = `${baseSlug}-${counter}`;
    counter++;
  }

  const merchant = await Merchant.create({
    ...payload,
    ownerUserId,
    slug,
  });

  return merchant;
};

const getAllMerchants = async (filters: IMerchantFilterParams) => {
  const pagination = calculatePagination(filters);
  const query: any = { accountStatus: 'active' };

  if (filters.search) {
    query.$or = [
      { businessName: { $regex: filters.search, $options: 'i' } },
      { tagline: { $regex: filters.search, $options: 'i' } },
      { description: { $regex: filters.search, $options: 'i' } },
    ];
  }

  if (filters.district) {
    query['address.district'] = { $regex: `^${filters.district}$`, $options: 'i' };
  }

  if (filters.division) {
    query['address.division'] = { $regex: `^${filters.division}$`, $options: 'i' };
  }

  if (filters.verificationStatus && filters.verificationStatus !== 'all') {
    query.verificationStatus = filters.verificationStatus;
  }

  if (filters.isFeatured === 'true') {
    query.isFeatured = true;
  }

  const sortCriteria: any = {};
  if (filters.sortBy === 'businessName') {
    sortCriteria.businessName = filters.sortOrder === 'desc' ? -1 : 1;
  } else if (filters.sortBy === 'ratingAverage') {
    sortCriteria['stats.ratingAverage'] = filters.sortOrder === 'asc' ? 1 : -1;
  } else if (filters.sortBy === 'totalInquiries') {
    sortCriteria['stats.totalInquiries'] = filters.sortOrder === 'asc' ? 1 : -1;
  } else if (filters.sortBy === 'oldest') {
    sortCriteria.createdAt = 1;
  } else {
    sortCriteria.createdAt = filters.sortOrder === 'asc' ? 1 : -1;
  }

  const [merchants, total] = await Promise.all([
    Merchant.find(query)
      .select('-__v')
      .populate('businessCategoryIds', 'name slug icon')
      .sort(sortCriteria)
      .skip(pagination.skip)
      .limit(pagination.limit),
    Merchant.countDocuments(query),
  ]);

  return {
    merchants,
    meta: {
      page: pagination.page,
      limit: pagination.limit,
      total,
      totalPages: Math.ceil(total / pagination.limit),
    },
  };
};

const getSingleMerchant = async (idOrSlug: string) => {
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(idOrSlug);
  const query = isObjectId ? { _id: idOrSlug } : { slug: idOrSlug.toLowerCase() };

  const merchant = await Merchant.findOne(query).populate('businessCategoryIds', 'name slug icon');
  if (!merchant) {
    throw new AppError('Merchant profile not found', 404);
  }

  // Increment profile views
  Merchant.updateOne({ _id: merchant._id }, { $inc: { 'stats.profileViews': 1 } }).exec();

  return merchant;
};

const getMerchantBySlug = async (slug: string) => {
  return getSingleMerchant(slug);
};

const getMyMerchantProfile = async (ownerUserId: string) => {
  const merchant = await Merchant.findOne({ ownerUserId })
    .populate('businessCategoryIds', 'name slug icon');

  if (!merchant) {
    throw new AppError('Merchant profile not found for this account', 404);
  }

  return merchant;
};

const updateMerchant = async (id: string, payload: any, currentUserId?: string, role?: string) => {
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
  const query = isObjectId ? { _id: id } : { slug: id.toLowerCase() };

  const merchant = await Merchant.findOne(query);
  if (!merchant) {
    throw new AppError('Merchant not found', 404);
  }

  const isOwner = currentUserId && merchant.ownerUserId.toString() === currentUserId.toString();
  const isAdmin = role === 'super_admin' || role === 'moderator';

  if (!isOwner && !isAdmin) {
    throw new AppError('Unauthorized to update this merchant', 403);
  }

  // Protect sensitive fields unless admin
  if (!isAdmin) {
    delete payload.verificationStatus;
    delete payload.verificationBadges;
    delete payload.verifiedAt;
    delete payload.isSponsored;
    delete payload.isFeatured;
    delete payload.accountStatus;
    delete payload.stats;
    delete payload.ownerUserId;
    delete payload._id;
  }

  // Handle Cloudinary old image cleanup for logo
  if (payload.logo) {
    const oldLogoId =
      merchant.logo?.public_id ||
      extractPublicIdFromUrl(
        typeof merchant.logo === 'string' ? merchant.logo : merchant.logo?.secure_url || ''
      );
    const newLogoUrl = typeof payload.logo === 'string' ? payload.logo : payload.logo.secure_url || '';
    const newLogoId =
      typeof payload.logo === 'object' && payload.logo.public_id
        ? payload.logo.public_id
        : extractPublicIdFromUrl(newLogoUrl) || '';

    if (oldLogoId && oldLogoId !== newLogoId) {
      deleteCloudinary(oldLogoId, 'image').catch((err) =>
        console.error('Failed to delete old merchant logo from Cloudinary:', err)
      );
    }
    payload.logo = {
      secure_url: newLogoUrl,
      public_id: newLogoId,
    };
  }

  // Handle Cloudinary old image cleanup for banner
  if (payload.banner) {
    const oldBannerId =
      merchant.banner?.public_id ||
      extractPublicIdFromUrl(
        typeof merchant.banner === 'string' ? merchant.banner : merchant.banner?.secure_url || ''
      );
    const newBannerUrl = typeof payload.banner === 'string' ? payload.banner : payload.banner.secure_url || '';
    const newBannerId =
      typeof payload.banner === 'object' && payload.banner.public_id
        ? payload.banner.public_id
        : extractPublicIdFromUrl(newBannerUrl) || '';

    if (oldBannerId && oldBannerId !== newBannerId) {
      deleteCloudinary(oldBannerId, 'image').catch((err) =>
        console.error('Failed to delete old merchant banner from Cloudinary:', err)
      );
    }
    payload.banner = {
      secure_url: newBannerUrl,
      public_id: newBannerId,
    };
  }

  Object.assign(merchant, payload);
  await merchant.save();

  return merchant;
};

const updateMyMerchantProfile = async (ownerUserId: string, payload: any) => {
  const merchant = await Merchant.findOne({ ownerUserId });
  if (!merchant) {
    throw new AppError('Merchant profile not found', 404);
  }

  delete payload.verificationStatus;
  delete payload.verificationBadges;
  delete payload.verifiedAt;
  delete payload.isSponsored;
  delete payload.isFeatured;
  delete payload.accountStatus;
  delete payload.stats;
  delete payload.ownerUserId;
  delete payload._id;

  // Handle Cloudinary old image cleanup for logo
  if (payload.logo) {
    const oldLogoId =
      merchant.logo?.public_id ||
      extractPublicIdFromUrl(
        typeof merchant.logo === 'string' ? merchant.logo : merchant.logo?.secure_url || ''
      );
    const newLogoUrl = typeof payload.logo === 'string' ? payload.logo : payload.logo.secure_url || '';
    const newLogoId =
      typeof payload.logo === 'object' && payload.logo.public_id
        ? payload.logo.public_id
        : extractPublicIdFromUrl(newLogoUrl) || '';

    if (oldLogoId && oldLogoId !== newLogoId) {
      deleteCloudinary(oldLogoId, 'image').catch((err) =>
        console.error('Failed to delete old merchant logo from Cloudinary:', err)
      );
    }
    payload.logo = {
      secure_url: newLogoUrl,
      public_id: newLogoId,
    };
  }

  // Handle Cloudinary old image cleanup for banner
  if (payload.banner) {
    const oldBannerId =
      merchant.banner?.public_id ||
      extractPublicIdFromUrl(
        typeof merchant.banner === 'string' ? merchant.banner : merchant.banner?.secure_url || ''
      );
    const newBannerUrl = typeof payload.banner === 'string' ? payload.banner : payload.banner.secure_url || '';
    const newBannerId =
      typeof payload.banner === 'object' && payload.banner.public_id
        ? payload.banner.public_id
        : extractPublicIdFromUrl(newBannerUrl) || '';

    if (oldBannerId && oldBannerId !== newBannerId) {
      deleteCloudinary(oldBannerId, 'image').catch((err) =>
        console.error('Failed to delete old merchant banner from Cloudinary:', err)
      );
    }
    payload.banner = {
      secure_url: newBannerUrl,
      public_id: newBannerId,
    };
  }

  Object.assign(merchant, payload);
  await merchant.save();

  return merchant;
};

const deleteMerchant = async (id: string, currentUserId?: string, role?: string) => {
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
  const query = isObjectId ? { _id: id } : { slug: id.toLowerCase() };

  const merchant = await Merchant.findOne(query);
  if (!merchant) {
    throw new AppError('Merchant not found', 404);
  }

  const isOwner = currentUserId && merchant.ownerUserId.toString() === currentUserId.toString();
  const isAdmin = role === 'super_admin';

  if (!isOwner && !isAdmin) {
    throw new AppError('Unauthorized to delete this merchant', 403);
  }

  merchant.accountStatus = 'suspended';
  await merchant.save();

  return { message: 'Merchant account suspended successfully' };
};

const recordContactClick = async (merchantId: string) => {
  await Merchant.updateOne({ _id: merchantId }, { $inc: { 'stats.contactClicks': 1 } });
  return { success: true };
};

export const MerchantService = {
  createMerchant,
  getAllMerchants,
  getSingleMerchant,
  getMerchantBySlug,
  getMyMerchantProfile,
  updateMerchant,
  updateMyMerchantProfile,
  deleteMerchant,
  recordContactClick,
};

