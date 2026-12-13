import { Request, Response, NextFunction } from 'express';
import { uploadCloudinary, deleteCloudinary } from '../../helpers/cloudinary';
import { sendResponse } from '../../helpers/apiResponse';
import CustomError from '../../helpers/CustomError';

const uploadSingleImage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.file) {
      throw new CustomError(400, 'No image file provided');
    }

    const result = await uploadCloudinary(req.file.path);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Image uploaded successfully to Cloudinary',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const uploadMultipleImages = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) {
      throw new CustomError(400, 'No image files provided');
    }

    const uploadPromises = files.map((file) => uploadCloudinary(file.path));
    const results = await Promise.all(uploadPromises);

    sendResponse({
      res,
      statusCode: 200,
      message: `${results.length} images uploaded successfully`,
      data: results,
    });
  } catch (error) {
    next(error);
  }
};

const deleteImage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { publicId } = req.params;
    if (!publicId) {
      throw new CustomError(400, 'Public ID is required');
    }

    await deleteCloudinary(publicId, 'image');
    sendResponse({
      res,
      statusCode: 200,
      message: 'Image deleted from Cloudinary',
    });
  } catch (error) {
    next(error);
  }
};

export const MediaController = {
  uploadSingleImage,
  uploadMultipleImages,
  deleteImage,
};
