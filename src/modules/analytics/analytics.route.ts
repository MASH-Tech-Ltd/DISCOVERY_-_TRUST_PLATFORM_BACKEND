import { Router } from 'express';
import { AnalyticsController } from './analytics.controller';
import { authMiddleware } from '../../middleware/authMiddleware';

const router = Router();

router.get('/get-merchant-analytics', authMiddleware('merchant'), AnalyticsController.getMerchantAnalytics);
router.get('/get-admin-platform-overview', authMiddleware('super_admin', 'moderator'), AnalyticsController.getAdminPlatformOverview);
router.get('/get-admin-merchants-stats', authMiddleware('super_admin', 'moderator'), AnalyticsController.getAdminMerchantsStats);
router.get('/get-admin-verification-stats', authMiddleware('super_admin', 'moderator'), AnalyticsController.getAdminVerificationStats);
router.get('/get-admin-complaints-stats', authMiddleware('super_admin', 'moderator'), AnalyticsController.getAdminComplaintsStats);

export const AnalyticsRoutes = router;

