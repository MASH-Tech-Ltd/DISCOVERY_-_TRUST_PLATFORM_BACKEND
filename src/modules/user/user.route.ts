import { Router } from 'express';
import { UserController } from './user.controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { upload } from '../../middleware/multer.middleware';

const router = Router();

router.get('/get-my-user-profile', authMiddleware(), UserController.getMyProfile);
router.patch(
  '/update-my-user-profile',
  authMiddleware(),
  upload.fields([
    { name: 'avatar', maxCount: 1 },
    { name: 'logo', maxCount: 1 },
    { name: 'banner', maxCount: 1 },
  ]),
  UserController.updateMyProfile
);

export const UserRoutes = router;

