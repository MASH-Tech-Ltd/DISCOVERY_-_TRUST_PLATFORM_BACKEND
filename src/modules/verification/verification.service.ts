import { VerificationApplication } from './verification.model';
import { Merchant } from '../merchant/merchant.model';
import { AppError } from '../../helpers/globalErrorHandler';
import { calculatePagination, IPaginationOptions } from '../../helpers/pagination';
import { deleteMultipleCloudinaryFromUrls } from '../../helpers/cloudinary';

const submitApplication = async (merchantId: string, payload: any) => {
  const merchant = await Merchant.findById(merchantId);
  if (!merchant) {
    throw new AppError('Merchant profile not found', 404);
  }

  let application = await VerificationApplication.findOne({ merchantId });

  if (application) {
    // Delete old documents from Cloudinary if replaced
    if (application.documents && Array.isArray(application.documents) && payload.documents) {
      const incomingUrls = new Set(payload.documents.map((d: any) => d.documentUrl).filter(Boolean));
      const urlsToDelete = application.documents
        .map((d: any) => d.documentUrl)
        .filter((url: string) => url && !incomingUrls.has(url));

      if (urlsToDelete.length > 0) {
        deleteMultipleCloudinaryFromUrls(urlsToDelete).catch((err) =>
          console.error('Failed to delete old verification documents from Cloudinary:', err)
        );
      }
    }

    application.tradeLicenseNumber = payload.tradeLicenseNumber;
    application.tinNumber = payload.tinNumber;
    application.documents = payload.documents;
    application.status = 'pending';
    application.history.push({
      action: 'submitted',
      performedBy: merchantId,
      performedByRole: 'merchant',
      notes: 'Resubmitted verification application',
      timestamp: new Date(),
    });
    await application.save();
  } else {
    application = new VerificationApplication({
      merchantId,
      businessName: merchant.businessName,
      tradeLicenseNumber: payload.tradeLicenseNumber,
      tinNumber: payload.tinNumber,
      documents: payload.documents,
      status: 'pending',
      history: [
        {
          action: 'submitted',
          performedBy: merchantId,
          performedByRole: 'merchant',
          notes: 'Initial verification submission',
          timestamp: new Date(),
        },
      ],
    });
    await application.save();
  }

  // Update merchant verification status to pending
  merchant.verificationStatus = 'pending';
  await merchant.save();

  return application;
};

const getMyApplication = async (merchantId: string) => {
  const application = await VerificationApplication.findOne({ merchantId });
  return application;
};

const getVerificationQueue = async (options: IPaginationOptions & { status?: string; search?: string }) => {
  const pagination = calculatePagination(options);
  const query: any = {};
  if (options.status && options.status !== 'all') {
    query.status = options.status;
  }
  if (options.search) {
    query.$or = [
      { businessName: { $regex: options.search, $options: 'i' } },
      { tradeLicenseNumber: { $regex: options.search, $options: 'i' } },
      { tinNumber: { $regex: options.search, $options: 'i' } },
    ];
  }

  const sortCriteria: any = {};
  if (options.sortBy === 'newest') {
    sortCriteria.createdAt = -1;
  } else if (options.sortBy === 'oldest') {
    sortCriteria.createdAt = 1;
  } else if (options.sortBy === 'businessName') {
    sortCriteria.businessName = options.sortOrder === 'desc' ? -1 : 1;
  } else {
    sortCriteria.createdAt = options.sortOrder === 'desc' ? -1 : 1;
  }

  const [applications, total] = await Promise.all([
    VerificationApplication.find(query)
      .populate('merchantId', 'businessName slug address publicContactMethods')
      .sort(sortCriteria)
      .skip(pagination.skip)
      .limit(pagination.limit),
    VerificationApplication.countDocuments(query),
  ]);

  return {
    applications,
    meta: {
      page: pagination.page,
      limit: pagination.limit,
      total,
      totalPages: Math.ceil(total / pagination.limit),
    },
  };
};

const reviewApplication = async (
  applicationId: string,
  reviewerId: string,
  reviewerRole: string,
  payload: {
    status: 'approved' | 'rejected' | 'needs_info' | 'under_review';
    reviewerNotes: string;
    verificationLevel?: 'basic_verified' | 'enhanced_verified';
    awardedBadges?: string[];
    tradeLicenseNumber?: string;
    tinNumber?: string;
  }
) => {
  const application = await VerificationApplication.findById(applicationId);
  if (!application) {
    throw new AppError('Verification application not found', 404);
  }

  application.status = payload.status;
  application.reviewerNotes = payload.reviewerNotes;
  application.reviewedBy = reviewerId as any;
  application.reviewedAt = new Date();

  if (payload.tradeLicenseNumber !== undefined) {
    application.tradeLicenseNumber = payload.tradeLicenseNumber.trim();
  }
  if (payload.tinNumber !== undefined) {
    application.tinNumber = payload.tinNumber.trim();
  }

  application.history.push({
    action: 'status_changed',
    performedBy: reviewerId,
    performedByRole: reviewerRole,
    notes: `${payload.status}: ${payload.reviewerNotes}${payload.tradeLicenseNumber ? ` (Trade License: ${payload.tradeLicenseNumber})` : ''}`,
    timestamp: new Date(),
  });

  await application.save();

  // If approved or rejected, update merchant record
  const merchant = await Merchant.findById(application.merchantId);
  if (merchant) {
    if (payload.status === 'approved') {
      merchant.verificationStatus = payload.verificationLevel || 'basic_verified';
      merchant.verifiedAt = new Date();

      if (payload.tradeLicenseNumber !== undefined) {
        merchant.tradeLicenseNumber = payload.tradeLicenseNumber.trim();
      } else if (application.tradeLicenseNumber) {
        merchant.tradeLicenseNumber = application.tradeLicenseNumber.trim();
      }

      const isNoneLicense =
        !merchant.tradeLicenseNumber ||
        merchant.tradeLicenseNumber.toLowerCase() === 'none' ||
        merchant.tradeLicenseNumber.toLowerCase().includes('without papers');

      if (payload.awardedBadges && payload.awardedBadges.length > 0) {
        merchant.verificationBadges = payload.awardedBadges as any;
      } else {
        if (isNoneLicense) {
          // Businesses verified without formal papers receive physical/phone verified & trusted merchant badges
          merchant.verificationBadges = [
            'phone_verified',
            'physical_store_verified',
            'trusted_merchant',
          ] as any;
        } else {
          merchant.verificationBadges = ['trade_license_verified', 'trusted_merchant'] as any;
        }
      }
    } else if (payload.status === 'rejected') {
      merchant.verificationStatus = 'rejected';
      merchant.verificationBadges = [];
    }
    await merchant.save();
  }

  return application;
};

export const VerificationService = {
  submitApplication,
  getMyApplication,
  getVerificationQueue,
  reviewApplication,
};
