import { Request, Response, NextFunction } from 'express';
import { ProductService } from './product.service';
import { sendResponse } from '../../helpers/apiResponse';
import { AppError } from '../../helpers/globalErrorHandler';
import { uploadCloudinary } from '../../helpers/cloudinary';

const getAllProducts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await ProductService.getAllProducts(req.query);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Products retrieved successfully',
      data: result.products,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

const getProductBySlug = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const product = await ProductService.getProductBySlug(req.params.slug);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Product retrieved successfully',
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

const getMyProducts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const merchantId = req.user?.merchantId;
    if (!merchantId) {
      throw new AppError('Merchant profile not found for this user', 400);
    }

    const result = await ProductService.getMerchantProducts(merchantId, req.query);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Merchant products retrieved',
      data: result.products,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const merchantId = req.user?.merchantId;
    if (!merchantId) {
      throw new AppError('Merchant account required to list products', 403);
    }

    const images: Array<{ public_id: string; secure_url: string; isPrimary?: boolean }> = [];

    // 1. If images passed as JSON string or array in body
    if (req.body.images) {
      let parsed = req.body.images;
      if (typeof parsed === 'string') {
        try {
          parsed = JSON.parse(parsed);
        } catch {
          parsed = [];
        }
      }
      if (Array.isArray(parsed)) {
        images.push(...parsed);
      }
    }

    // 2. Upload files in backend to Cloudinary (like electronics multitenant)
    if (req.files && Array.isArray(req.files) && req.files.length > 0) {
      for (let i = 0; i < req.files.length; i++) {
        const file = req.files[i];
        const uploadResult = await uploadCloudinary(file.path);
        images.push({
          public_id: uploadResult.public_id,
          secure_url: uploadResult.secure_url,
          isPrimary: images.length === 0 && i === 0,
        });
      }
    }

    if (images.length === 0) {
      throw new AppError('At least one product image is required. Please upload an image file.', 400);
    }

    req.body.images = images;

    // Parse multipart stringified objects/arrays
    if (typeof req.body.specifications === 'string') {
      try {
        req.body.specifications = JSON.parse(req.body.specifications);
      } catch {
        req.body.specifications = [];
      }
    }
    if (typeof req.body.variants === 'string') {
      try {
        req.body.variants = JSON.parse(req.body.variants);
      } catch {
        req.body.variants = [];
      }
    }
    if (typeof req.body.tags === 'string') {
      try {
        req.body.tags = JSON.parse(req.body.tags);
      } catch {
        req.body.tags = req.body.tags.split(',').map((t: string) => t.trim()).filter(Boolean);
      }
    }
    if (typeof req.body.searchTerms === 'string') {
      try {
        req.body.searchTerms = JSON.parse(req.body.searchTerms);
      } catch {}
    }

    const product = await ProductService.createProduct(merchantId, req.body);
    sendResponse({
      res,
      statusCode: 201,
      message: 'Product listed successfully',
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const merchantId = req.user?.merchantId;
    if (!merchantId) {
      throw new AppError('Merchant account required', 403);
    }

    // Backend Image Upload to Cloudinary for new files
    if (req.files && Array.isArray(req.files) && req.files.length > 0) {
      const newImages: Array<{ public_id: string; secure_url: string; isPrimary?: boolean }> = [];
      for (const file of req.files) {
        const uploadResult = await uploadCloudinary(file.path);
        newImages.push({
          public_id: uploadResult.public_id,
          secure_url: uploadResult.secure_url,
          isPrimary: false,
        });
      }

      let existingImages = req.body.images;
      if (typeof existingImages === 'string') {
        try {
          existingImages = JSON.parse(existingImages);
        } catch {
          existingImages = [];
        }
      }
      req.body.images = Array.isArray(existingImages) ? [...existingImages, ...newImages] : newImages;
    } else if (typeof req.body.images === 'string') {
      try {
        req.body.images = JSON.parse(req.body.images);
      } catch {}
    }

    if (typeof req.body.specifications === 'string') {
      try {
        req.body.specifications = JSON.parse(req.body.specifications);
      } catch {
        req.body.specifications = [];
      }
    }
    if (typeof req.body.variants === 'string') {
      try {
        req.body.variants = JSON.parse(req.body.variants);
      } catch {
        req.body.variants = [];
      }
    }
    if (typeof req.body.tags === 'string') {
      try {
        req.body.tags = JSON.parse(req.body.tags);
      } catch {
        req.body.tags = req.body.tags.split(',').map((t: string) => t.trim()).filter(Boolean);
      }
    }
    if (typeof req.body.searchTerms === 'string') {
      try {
        req.body.searchTerms = JSON.parse(req.body.searchTerms);
      } catch {}
    }

    const updated = await ProductService.updateProduct(merchantId, req.params.id, req.body);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Product updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const merchantId = req.user?.merchantId;
    if (!merchantId) {
      throw new AppError('Merchant account required', 403);
    }

    await ProductService.deleteProduct(merchantId, req.params.id);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

const moderateProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const product = await ProductService.moderateProduct(req.params.id, req.body.moderationStatus);
    sendResponse({
      res,
      statusCode: 200,
      message: `Product moderation updated to ${req.body.moderationStatus}`,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

const recordImpressions = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { productIds } = req.body;
    const result = await ProductService.recordImpressions(productIds);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Impressions recorded',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const voteProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const { voteType } = req.body;
    if (!['up', 'down'].includes(voteType)) {
      throw new AppError('Invalid voteType. Must be "up" or "down"', 400);
    }
    const result = await ProductService.voteProduct(req.params.id, userId, voteType);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Vote updated successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const ProductController = {
  getAllProducts,
  getProductBySlug,
  getMyProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  moderateProduct,
  recordImpressions,
  voteProduct,
};

