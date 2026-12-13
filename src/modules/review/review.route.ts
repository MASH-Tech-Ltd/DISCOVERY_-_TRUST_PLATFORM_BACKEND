import { Router } from 'express';
import { ReviewController } from './review.controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { validateRequest } from '../../middleware/validateRequest';
import {
  createReviewValidationSchema,
  moderateReviewValidationSchema,
} from './review.validation';

const router = Router();

// Public reviews
router.get('/get-merchant-reviews/:merchantId', ReviewController.getMerchantReviews);
router.get('/get-product-reviews/:productId', ReviewController.getProductReviews);

// Authenticated registered customer / user review submission
router.post(
  '/create-review',
  authMiddleware('customer', 'merchant', 'moderator', 'super_admin'),
  validateRequest(createReviewValidationSchema),
  ReviewController.createReview
);

// Admin / Moderator moderation endpoint
router.patch(
  '/moderate-review/:id',
  authMiddleware('super_admin', 'moderator'),
  validateRequest(moderateReviewValidationSchema),
  ReviewController.moderateReview
);

export const ReviewRoutes = router;
