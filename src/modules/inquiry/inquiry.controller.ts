import { Request, Response, NextFunction } from 'express';
import { InquiryService } from './inquiry.service';
import { sendResponse } from '../../helpers/apiResponse';
import { AppError } from '../../helpers/globalErrorHandler';

const createInquiry = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const customerId = req.user?.userId;
    const inquiry = await InquiryService.createInquiry(req.body, customerId);

    sendResponse({
      res,
      statusCode: 201,
      message: 'Inquiry submitted successfully. The merchant has received your request.',
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};

const getMerchantInquiries = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const merchantId = req.user?.merchantId;
    if (!merchantId) {
      throw new AppError('Merchant profile not found', 403);
    }

    const result = await InquiryService.getMerchantInquiries(merchantId, req.query);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Inquiries retrieved successfully',
      data: result.inquiries,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

const getInquiryByIdForMerchant = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const merchantId = req.user?.merchantId;
    if (!merchantId) {
      throw new AppError('Merchant profile not found', 403);
    }

    const inquiry = await InquiryService.getInquiryByIdForMerchant(merchantId, req.params.id);
    sendResponse({
      res,
      statusCode: 200,
      message: 'Inquiry details retrieved',
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};

const updateInquiryStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const merchantId = req.user?.merchantId;
    if (!merchantId) {
      throw new AppError('Merchant profile not found', 403);
    }

    const { status, note, merchantNotes } = req.body;
    const updated = await InquiryService.updateInquiryStatus(
      merchantId,
      req.params.id,
      status,
      note,
      merchantNotes
    );

    sendResponse({
      res,
      statusCode: 200,
      message: `Inquiry status updated to ${status}`,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

const getCustomerInquiries = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const customerId = req.user!.userId;
    const result = await InquiryService.getCustomerInquiries(customerId, req.query);

    sendResponse({
      res,
      statusCode: 200,
      message: 'My inquiries retrieved',
      data: result.inquiries,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

export const InquiryController = {
  createInquiry,
  getMerchantInquiries,
  getInquiryByIdForMerchant,
  updateInquiryStatus,
  getCustomerInquiries,
};
