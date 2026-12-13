import { Request, Response, NextFunction } from 'express';
import { AnalyticsService } from './analytics.service';
import { sendResponse } from '../../helpers/apiResponse';
import { AppError } from '../../helpers/globalErrorHandler';

const getMerchantAnalytics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const merchantId = req.user?.merchantId;
    if (!merchantId) {
      throw new AppError('Merchant profile not found', 403);
    }

    const stats = await AnalyticsService.getMerchantAnalytics(merchantId);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Merchant analytics retrieved',
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

const getAdminPlatformOverview = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const overview = await AnalyticsService.getAdminPlatformOverview();
    sendResponse({
      res,
      statusCode: 200,
      message: 'Platform overview metrics retrieved',
      data: overview,
    });
  } catch (error) {
    next(error);
  }
};

const getAdminMerchantsStats = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const stats = await AnalyticsService.getAdminMerchantsStats();
    sendResponse({
      res,
      statusCode: 200,
      message: 'Admin merchants statistics retrieved',
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

const getAdminVerificationStats = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const stats = await AnalyticsService.getAdminVerificationStats();
    sendResponse({
      res,
      statusCode: 200,
      message: 'Admin verification queue statistics retrieved',
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

const getAdminComplaintsStats = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const stats = await AnalyticsService.getAdminComplaintsStats();
    sendResponse({
      res,
      statusCode: 200,
      message: 'Admin complaints statistics retrieved',
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

export const AnalyticsController = {
  getMerchantAnalytics,
  getAdminPlatformOverview,
  getAdminMerchantsStats,
  getAdminVerificationStats,
  getAdminComplaintsStats,
};

