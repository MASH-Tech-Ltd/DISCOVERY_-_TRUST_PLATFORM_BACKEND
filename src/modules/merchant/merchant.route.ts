import { Router } from 'express';
import { MerchantController } from './merchant.controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { validateRequest } from '../../middleware/validateRequest';
import { createMerchantValidationSchema, updateMerchantValidationSchema } from './merchant.validation';

const router = Router();

// 1. Create Merchant routes (Requested: create-marchant, create-merchant)
router.post(
  '/create-merchant',
  authMiddleware('merchant', 'customer'),
  validateRequest(createMerchantValidationSchema),
  MerchantController.createMerchant
);
router.post(
  '/create-marchant',
  authMiddleware('merchant', 'customer'),
  validateRequest(createMerchantValidationSchema),
  MerchantController.createMerchant
);

// 2. Get All Merchants routes (Requested: getall-merchant, get-all-merchants)
router.get('/getall-merchant', MerchantController.getAllMerchants);
router.get('/get-all-merchants', MerchantController.getAllMerchants);

// 3. Get Single Merchant routes (Requested: get-single-merchant, get merchant)
router.get('/get-single-merchant/:id', MerchantController.getSingleMerchant);
router.get('/get-merchant/:id', MerchantController.getSingleMerchant);
router.get('/get-merchant-by-slug/:slug', MerchantController.getMerchantBySlug);

import { upload } from '../../middleware/multer.middleware';

// 4. Update Merchant routes (Requested: update-merchant)
router.patch(
  '/update-merchant/:id',
  authMiddleware('merchant', 'super_admin', 'moderator'),
  upload.fields([
    { name: 'logo', maxCount: 1 },
    { name: 'banner', maxCount: 1 },
  ]),
  validateRequest(updateMerchantValidationSchema),
  MerchantController.updateMerchant
);
router.patch(
  '/update-my-merchant-profile',
  authMiddleware('merchant'),
  upload.fields([
    { name: 'logo', maxCount: 1 },
    { name: 'banner', maxCount: 1 },
  ]),
  validateRequest(updateMerchantValidationSchema),
  MerchantController.updateMyProfile
);

// 5. Delete Merchant routes (Requested: delete-merchand, delete-merchant)
router.delete(
  '/delete-merchant/:id',
  authMiddleware('merchant', 'super_admin'),
  MerchantController.deleteMerchant
);
router.delete(
  '/delete-merchand/:id',
  authMiddleware('merchant', 'super_admin'),
  MerchantController.deleteMerchant
);

// 6. Profile & Engagement routes
router.get('/get-my-merchant-profile', authMiddleware('merchant'), MerchantController.getMyProfile);
router.post('/record-contact-click/:id', MerchantController.recordContactClick);

export const MerchantRoutes = router;

