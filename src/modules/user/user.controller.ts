import { Request, Response, NextFunction } from 'express';
import { UserService } from './user.service';
import { sendResponse } from '../../helpers/apiResponse';
import { uploadCloudinary } from '../../helpers/cloudinary';

const getMyProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const user = await UserService.getProfile(userId);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Profile retrieved',
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const updateMyProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user!.userId;

    // Handle files uploaded through backend multer
    const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
    const singleFile = req.file as Express.Multer.File | undefined;

    if (files) {
      if (files.avatar && files.avatar.length > 0) {
        const uploadResult = await uploadCloudinary(files.avatar[0].path);
        req.body.avatar = {
          public_id: uploadResult.public_id,
          secure_url: uploadResult.secure_url,
        };
      }
      if (files.logo && files.logo.length > 0) {
        const uploadResult = await uploadCloudinary(files.logo[0].path);
        if (!req.body.merchantData) req.body.merchantData = {};
        req.body.merchantData.logo = {
          public_id: uploadResult.public_id,
          secure_url: uploadResult.secure_url,
        };
      }
      if (files.banner && files.banner.length > 0) {
        const uploadResult = await uploadCloudinary(files.banner[0].path);
        if (!req.body.merchantData) req.body.merchantData = {};
        req.body.merchantData.banner = {
          public_id: uploadResult.public_id,
          secure_url: uploadResult.secure_url,
        };
      }
    } else if (singleFile) {
      const uploadResult = await uploadCloudinary(singleFile.path);
      req.body.avatar = {
        public_id: uploadResult.public_id,
        secure_url: uploadResult.secure_url,
      };
    }

    // Parse merchantData if it was sent as stringified JSON in multipart/form-data
    if (typeof req.body.merchantData === 'string' && req.body.merchantData.startsWith('{')) {
      try {
        req.body.merchantData = JSON.parse(req.body.merchantData);
      } catch (e) {
        // keep as is
      }
    }

    const updated = await UserService.updateProfile(userId, req.body);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Profile updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const UserController = {
  getMyProfile,
  updateMyProfile,
};

