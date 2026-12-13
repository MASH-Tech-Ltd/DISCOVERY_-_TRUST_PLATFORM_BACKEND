import { Inquiry } from './inquiry.model';
import { Product } from '../product/product.model';
import { Merchant } from '../merchant/merchant.model';
import { AppError } from '../../helpers/globalErrorHandler';
import { calculatePagination, IPaginationOptions } from '../../helpers/pagination';

export interface IInquiryFilterParams extends IPaginationOptions {
  status?: string;
  search?: string;
}

const createInquiry = async (payload: any, customerId?: string) => {
  const product = await Product.findById(payload.productId);
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  const inquiry = new Inquiry({
    ...payload,
    merchantId: product.merchantId,
    customerId: customerId || undefined,
    status: 'new',
    timeline: [
      {
        status: 'new',
        note: 'Inquiry submitted by customer',
        updatedBy: customerId || 'guest_customer',
        timestamp: new Date(),
      },
    ],
  });

  await inquiry.save();

  // Increment counters asynchronously
  Product.updateOne({ _id: product._id }, { $inc: { inquiryCount: 1 } }).exec();
  Merchant.updateOne({ _id: product.merchantId }, { $inc: { 'stats.totalInquiries': 1 } }).exec();

  return inquiry;
};

const getMerchantInquiries = async (merchantId: string, filters: IInquiryFilterParams) => {
  const pagination = calculatePagination(filters);
  const query: any = { merchantId };

  if (filters.status) {
    query.status = filters.status;
  }

  if (filters.search) {
    query.$or = [
      { customerName: { $regex: filters.search, $options: 'i' } },
      { customerPhone: { $regex: filters.search, $options: 'i' } },
      { message: { $regex: filters.search, $options: 'i' } },
    ];
  }

  const [inquiries, total] = await Promise.all([
    Inquiry.find(query)
      .populate('productId', 'title slug price images')
      .sort({ createdAt: -1 })
      .skip(pagination.skip)
      .limit(pagination.limit),
    Inquiry.countDocuments(query),
  ]);

  return {
    inquiries,
    meta: {
      page: pagination.page,
      limit: pagination.limit,
      total,
      totalPages: Math.ceil(total / pagination.limit),
    },
  };
};

const getInquiryByIdForMerchant = async (merchantId: string, inquiryId: string) => {
  const inquiry = await Inquiry.findById(inquiryId)
    .populate('productId', 'title slug price images');

  if (!inquiry) {
    throw new AppError('Inquiry not found', 404);
  }

  // IDOR Protection: merchant can ONLY view their own inquiries
  if (inquiry.merchantId.toString() !== merchantId.toString()) {
    throw new AppError('Forbidden: Access denied to this inquiry', 403);
  }

  // Auto-mark as 'viewed' if currently 'new'
  if (inquiry.status === 'new') {
    inquiry.status = 'viewed';
    inquiry.timeline.push({
      status: 'viewed',
      note: 'Inquiry viewed by merchant',
      updatedBy: merchantId,
      timestamp: new Date(),
    });
    await inquiry.save();
  }

  return inquiry;
};

const updateInquiryStatus = async (
  merchantId: string,
  inquiryId: string,
  status: string,
  note?: string,
  merchantNotes?: string
) => {
  const inquiry = await Inquiry.findById(inquiryId);
  if (!inquiry) {
    throw new AppError('Inquiry not found', 404);
  }

  if (inquiry.merchantId.toString() !== merchantId.toString()) {
    throw new AppError('Forbidden: Access denied', 403);
  }

  inquiry.status = status as any;
  if (merchantNotes !== undefined) {
    inquiry.merchantNotes = merchantNotes;
  }

  inquiry.timeline.push({
    status: status as any,
    note: note || `Status updated to ${status}`,
    updatedBy: merchantId,
    timestamp: new Date(),
  });

  await inquiry.save();
  return inquiry;
};

const getCustomerInquiries = async (customerId: string, options: IPaginationOptions) => {
  const pagination = calculatePagination(options);
  const query = { customerId };

  const [inquiries, total] = await Promise.all([
    Inquiry.find(query)
      .populate('productId', 'title slug price images')
      .populate('merchantId', 'businessName slug publicContactMethods')
      .sort({ createdAt: -1 })
      .skip(pagination.skip)
      .limit(pagination.limit),
    Inquiry.countDocuments(query),
  ]);

  return {
    inquiries,
    meta: {
      page: pagination.page,
      limit: pagination.limit,
      total,
      totalPages: Math.ceil(total / pagination.limit),
    },
  };
};

export const InquiryService = {
  createInquiry,
  getMerchantInquiries,
  getInquiryByIdForMerchant,
  updateInquiryStatus,
  getCustomerInquiries,
};
