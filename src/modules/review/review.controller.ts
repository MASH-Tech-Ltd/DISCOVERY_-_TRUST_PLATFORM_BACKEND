import { Request, Response, NextFunction } from 'express';
import { ReviewService } from './review.service';
import { sendResponse } from '../../helpers/apiResponse';

const createReview = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const authorId = req.user!.userId;
    const authorName = req.user!.email.split('@')[0];
    const review = await ReviewService.createReview(authorId, authorName, req.body);

    sendResponse({
      res,
      statusCode: 201,
      message: 'Review submitted successfully',
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

const getMerchantReviews = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await ReviewService.getMerchantReviews(req.params.merchantId, req.query);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Reviews retrieved successfully',
      data: result.reviews,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

const getProductReviews = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await ReviewService.getProductReviews(req.params.productId, req.query);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Product reviews retrieved successfully',
      data: {
        reviews: result.reviews,
        stats: result.stats,
        meta: result.meta,
      },
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

const moderateReview = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { status, moderationNote } = req.body;
    const review = await ReviewService.moderateReview(req.params.id, status, moderationNote);
    sendResponse({
      res,
      statusCode: 200,
      message: `Review moderation status updated to ${status}`,
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

export const ReviewController = {
  createReview,
  getMerchantReviews,
  getProductReviews,
  moderateReview,
};
