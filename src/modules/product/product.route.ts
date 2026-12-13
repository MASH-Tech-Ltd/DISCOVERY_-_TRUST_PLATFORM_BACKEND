import { Router } from 'express';
import { ProductController } from './product.controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { validateRequest } from '../../middleware/validateRequest';
import { upload } from '../../middleware/multer.middleware';
import {
  createProductValidationSchema,
  updateProductValidationSchema,
  moderateProductValidationSchema,
} from './product.validation';

const router = Router();

// Public catalog routes
router.get('/get-all-products', ProductController.getAllProducts);
router.get('/get-product-by-slug/:slug', ProductController.getProductBySlug);
router.post('/record-impressions', ProductController.recordImpressions);
router.post('/vote-product/:id', authMiddleware('customer', 'moderator', 'super_admin'), ProductController.voteProduct);

// Merchant catalog routes
router.get('/get-my-products', authMiddleware('merchant'), ProductController.getMyProducts);
router.post(
  '/create-product',
  authMiddleware('merchant'),
  upload.array('images', 5),
  validateRequest(createProductValidationSchema),
  ProductController.createProduct
);
router.patch(
  '/update-product/:id',
  authMiddleware('merchant'),
  upload.array('images', 5),
  validateRequest(updateProductValidationSchema),
  ProductController.updateProduct
);
router.delete('/delete-product/:id', authMiddleware('merchant'), ProductController.deleteProduct);

// Moderator & Admin routes
router.patch(
  '/moderate-product/:id',
  authMiddleware('super_admin', 'moderator'),
  validateRequest(moderateProductValidationSchema),
  ProductController.moderateProduct
);

export const ProductRoutes = router;
