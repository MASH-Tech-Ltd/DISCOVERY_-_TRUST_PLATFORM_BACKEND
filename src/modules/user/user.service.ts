import { User } from '../auth/auth.model';
import { Merchant } from '../merchant/merchant.model';
import { AppError } from '../../helpers/globalErrorHandler';
import { deleteCloudinary, extractPublicIdFromUrl } from '../../helpers/cloudinary';

const getProfile = async (userId: string) => {
  const user = await User.findById(userId).select('-password');
  if (!user) {
    throw new AppError('User not found', 404);
  }

  let merchant = null;
  if (user.role === 'merchant' || user.merchantId) {
    merchant = await Merchant.findOne({ ownerUserId: user._id });
  }

  return { user, merchant };
};

const updateProfile = async (
  userId: string,
  payload: {
    name?: string;
    phone?: string;
    avatar?: any;
    currentPassword?: string;
    newPassword?: string;
    merchantData?: any;
  }
) => {
  const user = await User.findById(userId).select('+password');
  if (!user) {
    throw new AppError('User not found', 404);
  }

  if (payload.name) user.name = payload.name.trim();
  if (payload.phone !== undefined) user.phone = payload.phone.trim();

  if (payload.avatar) {
    const oldAvatarPublicId =
      user.avatar?.public_id ||
      extractPublicIdFromUrl(user.avatar?.secure_url || '');

    const newUrl =
      typeof payload.avatar === 'string'
        ? payload.avatar
        : payload.avatar.secure_url || '';
    const newPublicId =
      typeof payload.avatar === 'object' && payload.avatar.public_id
        ? payload.avatar.public_id
        : extractPublicIdFromUrl(newUrl) || '';

    // If new image is different, delete old avatar from Cloudinary
    if (oldAvatarPublicId && oldAvatarPublicId !== newPublicId) {
      deleteCloudinary(oldAvatarPublicId, 'image').catch((err) =>
        console.error('Failed to delete old avatar from Cloudinary:', err)
      );
    }

    user.avatar = {
      secure_url: newUrl,
      public_id: newPublicId,
    };
  }

  // Handle password change if requested
  if (payload.newPassword) {
    if (!payload.currentPassword) {
      throw new AppError('Current password is required to set a new password', 400);
    }
    const isMatch = await user.comparePassword(payload.currentPassword);
    if (!isMatch) {
      throw new AppError('Current password does not match', 400);
    }
    if (payload.newPassword.length < 6) {
      throw new AppError('New password must be at least 6 characters', 400);
    }
    user.password = payload.newPassword;
  }

  await user.save();

  // If user is merchant and merchantData is passed, update merchant profile as well
  let merchant = null;
  if (user.role === 'merchant') {
    merchant = await Merchant.findOne({ ownerUserId: user._id });
    if (merchant && payload.merchantData) {
      const md = payload.merchantData;
      if (md.businessName) merchant.businessName = md.businessName;
      if (md.tagline !== undefined) merchant.tagline = md.tagline;
      if (md.description !== undefined) merchant.description = md.description;
      if (md.address) {
        merchant.address = { ...merchant.address, ...md.address };
      }
      if (md.publicContactMethods) {
        merchant.publicContactMethods = {
          ...merchant.publicContactMethods,
          ...md.publicContactMethods,
        };
      }
      if (md.logo) {
        const oldLogoId =
          merchant.logo?.public_id ||
          extractPublicIdFromUrl(
            typeof merchant.logo === 'string' ? merchant.logo : merchant.logo?.secure_url || ''
          );

        const newLogoUrl = typeof md.logo === 'string' ? md.logo : md.logo.secure_url || '';
        const newLogoId =
          typeof md.logo === 'object' && md.logo.public_id
            ? md.logo.public_id
            : extractPublicIdFromUrl(newLogoUrl) || '';

        if (oldLogoId && oldLogoId !== newLogoId) {
          deleteCloudinary(oldLogoId, 'image').catch((err) =>
            console.error('Failed to delete old merchant logo from Cloudinary:', err)
          );
        }

        merchant.logo = {
          secure_url: newLogoUrl,
          public_id: newLogoId,
        };
      }
      if (md.banner) {
        const oldBannerId =
          merchant.banner?.public_id ||
          extractPublicIdFromUrl(
            typeof merchant.banner === 'string' ? merchant.banner : merchant.banner?.secure_url || ''
          );

        const newBannerUrl = typeof md.banner === 'string' ? md.banner : md.banner.secure_url || '';
        const newBannerId =
          typeof md.banner === 'object' && md.banner.public_id
            ? md.banner.public_id
            : extractPublicIdFromUrl(newBannerUrl) || '';

        if (oldBannerId && oldBannerId !== newBannerId) {
          deleteCloudinary(oldBannerId, 'image').catch((err) =>
            console.error('Failed to delete old merchant banner from Cloudinary:', err)
          );
        }

        merchant.banner = {
          secure_url: newBannerUrl,
          public_id: newBannerId,
        };
      }
      await merchant.save();
    }
  }

  const safeUser = await User.findById(userId).select('-password');
  return { user: safeUser, merchant };
};

export const UserService = {
  getProfile,
  updateProfile,
};

