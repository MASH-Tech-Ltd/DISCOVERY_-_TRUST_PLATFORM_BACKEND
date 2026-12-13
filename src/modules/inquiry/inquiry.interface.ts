import { Document, Types } from 'mongoose';

export type InquiryStatus =
  | 'new'
  | 'viewed'
  | 'contacted'
  | 'in_discussion'
  | 'closed'
  | 'cancelled';

export interface IInquiryTimelineEntry {
  status: InquiryStatus;
  note?: string;
  updatedBy: Types.ObjectId | string;
  timestamp: Date;
}

export interface IInquiry extends Document {
  _id: Types.ObjectId;
  merchantId: Types.ObjectId;
  productId: Types.ObjectId;
  customerId?: Types.ObjectId;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerCity?: string;
  quantity?: number;
  message?: string;
  status: InquiryStatus;
  merchantNotes?: string;
  timeline: IInquiryTimelineEntry[];
  createdAt: Date;
  updatedAt: Date;
}
