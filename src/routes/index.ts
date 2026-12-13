import { Router } from 'express';
import { AuthRoutes } from '../modules/auth/auth.route';
import { UserRoutes } from '../modules/user/user.route';
import { MerchantRoutes } from '../modules/merchant/merchant.route';
import { CategoryRoutes } from '../modules/category/category.route';
import { ProductRoutes } from '../modules/product/product.route';
import { SearchRoutes } from '../modules/search/search.route';
import { InquiryRoutes } from '../modules/inquiry/inquiry.route';
import { VerificationRoutes } from '../modules/verification/verification.route';
import { ReviewRoutes } from '../modules/review/review.route';
import { ComplaintRoutes } from '../modules/complaint/complaint.route';
import { AnalyticsRoutes } from '../modules/analytics/analytics.route';
import { MediaRoutes } from '../modules/media/media.route';

const router = Router();

const moduleRoutes = [
  { path: '/auth', route: AuthRoutes },
  { path: '/users', route: UserRoutes },
  { path: '/merchants', route: MerchantRoutes },
  { path: '/merchant', route: MerchantRoutes },
  { path: '/categories', route: CategoryRoutes },
  { path: '/category', route: CategoryRoutes },
  { path: '/products', route: ProductRoutes },
  { path: '/product', route: ProductRoutes },
  { path: '/search', route: SearchRoutes },
  { path: '/inquiries', route: InquiryRoutes },
  { path: '/verification', route: VerificationRoutes },
  { path: '/reviews', route: ReviewRoutes },
  { path: '/complaints', route: ComplaintRoutes },
  { path: '/analytics', route: AnalyticsRoutes },
  { path: '/media', route: MediaRoutes },
];

moduleRoutes.forEach((r) => router.use(r.path, r.route));

router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Multi-Vendor Discovery & Trust Platform API',
  });
});

export default router;
