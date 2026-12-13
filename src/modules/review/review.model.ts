import { Schema, model } from 'mongoose';
import { IReview } from './review.interface';

const reviewSchema = new Schema<IReview>(
  {
    merchantId: { type: Schema.Types.ObjectId, ref: 'Merchant', required: true },
    productId: { type: Schema.Types.ObjectId, ref: 'Product' },
    authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, trim: true },
    comment: { type: String, required: true, trim: true },
    isVerifiedInquiry: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'approved', // Auto-approved unless flagged by content filter
    },
    moderationNote: { type: String },
  },
  {
    timestamps: true,
  }
);

reviewSchema.index({ merchantId: 1, status: 1, createdAt: -1 });
reviewSchema.index({ productId: 1, status: 1 });
reviewSchema.index({ authorId: 1 });

export const Review = model<IReview>('Review', reviewSchema);
