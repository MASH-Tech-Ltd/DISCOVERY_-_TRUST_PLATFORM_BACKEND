import { Router } from 'express';
import { MediaController } from './media.controller';
import { upload } from '../../middleware/multer.middleware';
import { authMiddleware } from '../../middleware/authMiddleware';

const router = Router();

router.post(
  '/upload-single-image',
  authMiddleware(),
  upload.single('image'),
  MediaController.uploadSingleImage
);

router.post(
  '/upload-multiple-images',
  authMiddleware(),
  upload.array('images', 10),
  MediaController.uploadMultipleImages
);

router.delete(
  '/delete-image/:publicId',
  authMiddleware(),
  MediaController.deleteImage
);

export const MediaRoutes = router;
