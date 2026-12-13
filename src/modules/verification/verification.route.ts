import { Router } from 'express';
import { VerificationController } from './verification.controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { validateRequest } from '../../middleware/validateRequest';
import {
  submitVerificationValidationSchema,
  reviewVerificationValidationSchema,
} from './verification.validation';

import { upload } from '../../middleware/multer.middleware';

const router = Router();

// Merchant submission and status
router.post(
  '/submit-verification',
  authMiddleware('merchant'),
  upload.array('documents', 5),
  validateRequest(submitVerificationValidationSchema),
  VerificationController.submitApplication
);
router.get('/get-my-verification', authMiddleware('merchant'), VerificationController.getMyApplication);

// Admin review endpoints
router.get(
  '/get-all-verification-queue',
  authMiddleware('super_admin', 'moderator'),
  VerificationController.getVerificationQueue
);
router.patch(
  '/review-verification/:id',
  authMiddleware('super_admin', 'moderator'),
  validateRequest(reviewVerificationValidationSchema),
  VerificationController.reviewApplication
);

export const VerificationRoutes = router;
