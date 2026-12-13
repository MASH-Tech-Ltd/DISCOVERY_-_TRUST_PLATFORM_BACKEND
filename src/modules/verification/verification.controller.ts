import { Request, Response, NextFunction } from 'express';
import { VerificationService } from './verification.service';
import { sendResponse } from '../../helpers/apiResponse';
import { AppError } from '../../helpers/globalErrorHandler';
import mongoose from 'mongoose';

import { uploadCloudinary } from '../../helpers/cloudinary';

const submitApplication = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const merchantId = req.user?.merchantId;
    if (!merchantId) {
      throw new AppError('Merchant profile not found', 403);
    }

    const documents: any[] = [];
    if (req.body.documents) {
      let parsed = req.body.documents;
      if (typeof parsed === 'string') {
        try {
          parsed = JSON.parse(parsed);
        } catch {
          parsed = [];
        }
      }
      if (Array.isArray(parsed)) {
        documents.push(...parsed);
      }
    }

    // Backend Document Upload to Cloudinary (like electronics multitenant)
    if (req.files && Array.isArray(req.files) && req.files.length > 0) {
      for (const file of req.files) {
        const uploadResult = await uploadCloudinary(file.path);
        documents.push({
          documentType: req.body.documentType || 'trade_license',
          documentNumber: req.body.tradeLicenseNumber,
          documentUrl: uploadResult.secure_url,
        });
      }
    }

    const isWithoutPapers =
      req.body.isWithoutPapers === true ||
      req.body.tradeLicenseNumber?.trim().toLowerCase() === 'none';

    if (documents.length === 0 && !isWithoutPapers) {
      throw new AppError('At least one verification document file is required', 400);
    }

    req.body.documents = documents;

    const application = await VerificationService.submitApplication(merchantId, req.body);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Verification application submitted for review',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

const getMyApplication = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const merchantId = req.user?.merchantId;
    if (!merchantId) {
      throw new AppError('Merchant profile not found', 403);
    }

    const application = await VerificationService.getMyApplication(merchantId);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Verification application status retrieved',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

const getVerificationQueue = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await VerificationService.getVerificationQueue(req.query);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Verification queue retrieved',
      data: result.applications,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};


const reviewApplication = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      throw new AppError('Invalid verification application ID', 400);
    }

    const reviewerId = req.user!.userId;
    const reviewerRole = req.user!.role;

    const payload = {
      ...req.body,
      reviewerNotes: req.body.reviewerNotes || req.body.reviewNotes || 'Verification review recorded',
      awardedBadges: req.body.awardedBadges || req.body.assignedBadges || [],
    };

    const application = await VerificationService.reviewApplication(
      req.params.id,
      reviewerId,
      reviewerRole,
      payload
    );

    sendResponse({
      res,
      statusCode: 200,
      message: `Verification application updated to ${req.body.status}`,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

export const VerificationController = {
  submitApplication,
  getMyApplication,
  getVerificationQueue,
  reviewApplication,
};
