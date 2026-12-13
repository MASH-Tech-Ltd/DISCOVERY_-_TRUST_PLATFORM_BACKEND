import { Router } from 'express';
import { InquiryController } from './inquiry.controller';
import { authMiddleware, optionalAuthMiddleware } from '../../middleware/authMiddleware';
import { validateRequest } from '../../middleware/validateRequest';
import { inquiryRateLimiter } from '../../middleware/rateLimiter';
import {
  createInquiryValidationSchema,
  updateInquiryStatusValidationSchema,
} from './inquiry.validation';

const router = Router();

// Customer inquiry submission
router.post(
  '/create-inquiry',
  inquiryRateLimiter,
  optionalAuthMiddleware,
  validateRequest(createInquiryValidationSchema),
  InquiryController.createInquiry
);

// Merchant inquiry management
router.get('/get-merchant-inquiries', authMiddleware('merchant'), InquiryController.getMerchantInquiries);
router.get('/get-single-inquiry/:id', authMiddleware('merchant'), InquiryController.getInquiryByIdForMerchant);
router.patch(
  '/update-inquiry-status/:id',
  authMiddleware('merchant'),
  validateRequest(updateInquiryStatusValidationSchema),
  InquiryController.updateInquiryStatus
);

// Customer inquiries
router.get('/get-customer-inquiries', authMiddleware('customer'), InquiryController.getCustomerInquiries);

export const InquiryRoutes = router;
