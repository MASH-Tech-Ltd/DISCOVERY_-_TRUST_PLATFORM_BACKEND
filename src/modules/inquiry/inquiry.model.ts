import { Schema, model } from 'mongoose';
import { IInquiry } from './inquiry.interface';

const inquirySchema = new Schema<IInquiry>(
  {
    merchantId: { type: Schema.Types.ObjectId, ref: 'Merchant', required: true },
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    customerId: { type: Schema.Types.ObjectId, ref: 'User' },
    customerName: { type: String, required: true, trim: true },
    customerPhone: { type: String, required: true, trim: true },
    customerEmail: { type: String, lowercase: true, trim: true },
    customerCity: { type: String, trim: true },
    quantity: { type: Number, default: 1 },
    message: { type: String, trim: true },
    status: {
      type: String,
      enum: ['new', 'viewed', 'contacted', 'in_discussion', 'closed', 'cancelled'],
      default: 'new',
    },
    merchantNotes: { type: String, trim: true },
    timeline: [
      {
        status: { type: String, required: true },
        note: { type: String },
        updatedBy: { type: Schema.Types.Mixed },
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true,
  }
);

inquirySchema.index({ merchantId: 1, status: 1, createdAt: -1 });
inquirySchema.index({ customerId: 1, createdAt: -1 });
inquirySchema.index({ productId: 1 });

export const Inquiry = model<IInquiry>('Inquiry', inquirySchema);
