import { Document, Types } from 'mongoose';

export type ReviewStatus = 'pending' | 'approved' | 'rejected';

export interface IReview extends Document {
  _id: Types.ObjectId;
  merchantId: Types.ObjectId;
  productId?: Types.ObjectId;
  authorId: Types.ObjectId;
  authorName: string;
  rating: number; // 1 to 5
  title?: string;
  comment: string;
  isVerifiedInquiry: boolean;
  status: ReviewStatus;
  moderationNote?: string;
  createdAt: Date;
  updatedAt: Date;
}
