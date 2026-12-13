import { Router } from 'express';
import { CategoryController } from './category.controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { validateRequest } from '../../middleware/validateRequest';
import {
  createCategoryValidationSchema,
  updateCategoryValidationSchema,
} from './category.validation';

import { upload } from '../../middleware/multer.middleware';

const router = Router();

// Public routes
router.get('/get-all-categories', CategoryController.getAllCategories);
router.get('/get-category-by-slug/:slug', CategoryController.getCategoryBySlug);

// Admin / Moderator routes
router.post(
  '/create-category',
  authMiddleware('super_admin', 'moderator'),
  upload.single('image'),
  validateRequest(createCategoryValidationSchema),
  CategoryController.createCategory
);
router.patch(
  '/update-category/:id',
  authMiddleware('super_admin', 'moderator'),
  upload.single('image'),
  validateRequest(updateCategoryValidationSchema),
  CategoryController.updateCategory
);
router.delete('/delete-category/:id', authMiddleware('super_admin'), CategoryController.deleteCategory);

export const CategoryRoutes = router;
