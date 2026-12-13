import { Request, Response, NextFunction } from 'express';
import { CategoryService } from './category.service';
import { sendResponse } from '../../helpers/apiResponse';
import { uploadCloudinary } from '../../helpers/cloudinary';

const getAllCategories = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const includeInactive = req.query.includeInactive === 'true';
    const categories = await CategoryService.getAllCategories(includeInactive);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Categories retrieved successfully',
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

const getCategoryBySlug = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const category = await CategoryService.getCategoryBySlug(req.params.slug);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Category retrieved successfully',
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

const createCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (req.file) {
      const uploadResult = await uploadCloudinary(req.file.path);
      req.body.icon = uploadResult.secure_url;
    }

    if (typeof req.body.name === 'string') {
      try {
        req.body.name = JSON.parse(req.body.name);
      } catch {
        req.body.name = { en: req.body.name, bn: req.body.name };
      }
    }

    const category = await CategoryService.createCategory(req.body);
    sendResponse({
      res,
      statusCode: 201,
      message: 'Category created successfully',
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

const updateCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (req.file) {
      const uploadResult = await uploadCloudinary(req.file.path);
      req.body.icon = uploadResult.secure_url;
    }

    if (typeof req.body.name === 'string') {
      try {
        req.body.name = JSON.parse(req.body.name);
      } catch {
        req.body.name = { en: req.body.name, bn: req.body.name };
      }
    }

    const updated = await CategoryService.updateCategory(req.params.id, req.body);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Category updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

const deleteCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    await CategoryService.deleteCategory(req.params.id);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Category deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const CategoryController = {
  getAllCategories,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
};
