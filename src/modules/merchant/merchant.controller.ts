import { Request, Response, NextFunction } from 'express';
import { MerchantService } from './merchant.service';
import { sendResponse } from '../../helpers/apiResponse';
import { uploadCloudinary } from '../../helpers/cloudinary';

const createMerchant = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const result = await MerchantService.createMerchant(userId, req.body);
    sendResponse({
      res,
      statusCode: 201,
      message: 'Merchant profile created successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllMerchants = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await MerchantService.getAllMerchants(req.query);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Merchants retrieved successfully',
      data: result.merchants,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

const getSingleMerchant = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = req.params.id || req.params.slug;
    const merchant = await MerchantService.getSingleMerchant(id);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Merchant profile retrieved successfully',
      data: merchant,
    });
  } catch (error) {
    next(error);
  }
};

const getMerchantBySlug = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const merchant = await MerchantService.getMerchantBySlug(req.params.slug);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Merchant profile retrieved successfully',
      data: merchant,
    });
  } catch (error) {
    next(error);
  }
};

const getMyProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const merchant = await MerchantService.getMyMerchantProfile(userId);
    sendResponse({
      res,
      statusCode: 200,
      message: 'My merchant profile retrieved',
      data: merchant,
    });
  } catch (error) {
    next(error);
  }
};

const updateMerchant = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const currentUserId = req.user?.userId;
    const role = req.user?.role;

    const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
    if (files?.logo && files.logo[0]) {
      const uploadResult = await uploadCloudinary(files.logo[0].path);
      req.body.logo = uploadResult.secure_url;
    }
    if (files?.banner && files.banner[0]) {
      const uploadResult = await uploadCloudinary(files.banner[0].path);
      req.body.banner = uploadResult.secure_url;
    }

    if (typeof req.body.address === 'string') {
      try { req.body.address = JSON.parse(req.body.address); } catch {}
    }
    if (typeof req.body.publicContactMethods === 'string') {
      try { req.body.publicContactMethods = JSON.parse(req.body.publicContactMethods); } catch {}
    }
    if (typeof req.body.businessCategoryIds === 'string') {
      try { req.body.businessCategoryIds = JSON.parse(req.body.businessCategoryIds); } catch {}
    }

    const updated = await MerchantService.updateMerchant(req.params.id, req.body, currentUserId, role);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Merchant updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

const updateMyProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user!.userId;

    const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
    if (files?.logo && files.logo[0]) {
      const uploadResult = await uploadCloudinary(files.logo[0].path);
      req.body.logo = uploadResult.secure_url;
    }
    if (files?.banner && files.banner[0]) {
      const uploadResult = await uploadCloudinary(files.banner[0].path);
      req.body.banner = uploadResult.secure_url;
    }

    if (typeof req.body.address === 'string') {
      try { req.body.address = JSON.parse(req.body.address); } catch {}
    }
    if (typeof req.body.publicContactMethods === 'string') {
      try { req.body.publicContactMethods = JSON.parse(req.body.publicContactMethods); } catch {}
    }
    if (typeof req.body.businessCategoryIds === 'string') {
      try { req.body.businessCategoryIds = JSON.parse(req.body.businessCategoryIds); } catch {}
    }

    const updated = await MerchantService.updateMyMerchantProfile(userId, req.body);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Merchant profile updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

const deleteMerchant = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const currentUserId = req.user?.userId;
    const role = req.user?.role;
    const result = await MerchantService.deleteMerchant(req.params.id, currentUserId, role);
    sendResponse({
      res,
      statusCode: 200,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

const recordContactClick = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    await MerchantService.recordContactClick(req.params.id);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Contact click recorded',
    });
  } catch (error) {
    next(error);
  }
};

export const MerchantController = {
  createMerchant,
  getAllMerchants,
  getSingleMerchant,
  getMerchantBySlug,
  getMyProfile,
  updateMerchant,
  updateMyProfile,
  deleteMerchant,
  recordContactClick,
};

