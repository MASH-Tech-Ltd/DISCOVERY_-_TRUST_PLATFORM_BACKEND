import { AnalyticsEvent } from './analytics.model';
import { Merchant } from '../merchant/merchant.model';
import { Product } from '../product/product.model';
import { Inquiry } from '../inquiry/inquiry.model';
import { VerificationApplication } from '../verification/verification.model';
import { Complaint } from '../complaint/complaint.model';
import { User } from '../auth/auth.model';

const recordEvent = async (payload: {
  eventType: 'product_view' | 'profile_view' | 'contact_click' | 'inquiry_submit' | 'search';
  targetId?: string;
  merchantId?: string;
  metadata?: any;
  ipAddress?: string;
}) => {
  try {
    await AnalyticsEvent.create(payload);
  } catch (err) {
    console.error('Failed to log analytics event:', err);
  }
};

const getMerchantAnalytics = async (merchantId: string) => {
  const merchant = await Merchant.findById(merchantId);
  const totalProducts = await Product.countDocuments({ merchantId });
  const totalInquiries = await Inquiry.countDocuments({ merchantId });

  // Inquiries breakdown by status
  const inquiryStatusCounts = await Inquiry.aggregate([
    { $match: { merchantId: merchant?._id } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  const statusMap: Record<string, number> = {};
  inquiryStatusCounts.forEach((item) => {
    statusMap[item._id] = item.count;
  });

  return {
    totalProducts,
    totalInquiries,
    profileViews: merchant?.stats.profileViews || 0,
    contactClicks: merchant?.stats.contactClicks || 0,
    ratingAverage: merchant?.stats.ratingAverage || 0,
    ratingCount: merchant?.stats.ratingCount || 0,
    inquiryBreakdown: statusMap,
  };
};

const getAdminPlatformOverview = async () => {
  const [
    totalMerchants,
    verifiedMerchants,
    totalProducts,
    totalInquiries,
    pendingVerifications,
    openComplaints,
    totalUsers,
  ] = await Promise.all([
    Merchant.countDocuments({ accountStatus: { $ne: 'deleted' } }),
    Merchant.countDocuments({ verificationStatus: { $in: ['basic_verified', 'enhanced_verified'] } }),
    Product.countDocuments({ moderationStatus: 'approved' }),
    Inquiry.countDocuments(),
    VerificationApplication.countDocuments({ status: 'pending' }),
    Complaint.countDocuments({ status: { $in: ['open', 'investigating'] } }),
    User.countDocuments({ accountStatus: { $ne: 'deleted' } }),
  ]);

  return {
    totalMerchants,
    verifiedMerchants,
    totalProducts,
    totalInquiries,
    pendingVerifications,
    openComplaints,
    totalUsers,
  };
};

const getAdminMerchantsStats = async () => {
  const [
    total,
    basicVerified,
    enhancedVerified,
    unverified,
    noneLicense,
    featured,
  ] = await Promise.all([
    Merchant.countDocuments({ accountStatus: { $ne: 'deleted' } }),
    Merchant.countDocuments({ verificationStatus: 'basic_verified' }),
    Merchant.countDocuments({ verificationStatus: 'enhanced_verified' }),
    Merchant.countDocuments({
      $or: [
        { verificationStatus: 'unverified' },
        { verificationStatus: { $exists: false } },
        { verificationStatus: null },
      ],
    }),
    Merchant.countDocuments({
      $or: [
        { tradeLicenseNumber: 'None' },
        { tradeLicenseNumber: { $regex: /^none$/i } },
        { tradeLicenseNumber: { $exists: false } },
        { tradeLicenseNumber: null },
        { tradeLicenseNumber: '' },
      ],
    }),
    Merchant.countDocuments({ isFeatured: true }),
  ]);

  return {
    total,
    basicVerified,
    enhancedVerified,
    unverified,
    noneLicense,
    featured,
  };
};

const getAdminVerificationStats = async () => {
  const [
    total,
    pending,
    underReview,
    approved,
    rejected,
    noneLicense,
  ] = await Promise.all([
    VerificationApplication.countDocuments({}),
    VerificationApplication.countDocuments({ status: 'pending' }),
    VerificationApplication.countDocuments({ status: { $in: ['under_review', 'needs_info'] } }),
    VerificationApplication.countDocuments({ status: 'approved' }),
    VerificationApplication.countDocuments({ status: 'rejected' }),
    VerificationApplication.countDocuments({
      $or: [
        { tradeLicenseNumber: 'None' },
        { tradeLicenseNumber: { $regex: /^none$/i } },
        { tradeLicenseNumber: { $exists: false } },
        { tradeLicenseNumber: null },
        { tradeLicenseNumber: '' },
      ],
    }),
  ]);

  const approvalRate = total > 0 ? Math.round((approved / total) * 100) : 0;

  return {
    total,
    pending,
    underReview,
    approved,
    rejected,
    noneLicense,
    approvalRate,
  };
};

const getAdminComplaintsStats = async () => {
  const [
    total,
    open,
    investigating,
    resolved,
    dismissed,
  ] = await Promise.all([
    Complaint.countDocuments({}),
    Complaint.countDocuments({ status: 'open' }),
    Complaint.countDocuments({ status: 'investigating' }),
    Complaint.countDocuments({ status: 'resolved' }),
    Complaint.countDocuments({ status: 'dismissed' }),
  ]);

  const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

  return {
    total,
    open,
    investigating,
    resolved,
    dismissed,
    resolutionRate,
  };
};

export const AnalyticsService = {
  recordEvent,
  getMerchantAnalytics,
  getAdminPlatformOverview,
  getAdminMerchantsStats,
  getAdminVerificationStats,
  getAdminComplaintsStats,
};

