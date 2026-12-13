import { Schema, model } from 'mongoose';
import { IVerificationApplication } from './verification.interface';

const verificationApplicationSchema = new Schema<IVerificationApplication>(
  {
    merchantId: { type: Schema.Types.ObjectId, ref: 'Merchant', required: true, unique: true },
    businessName: { type: String, required: true },
    tradeLicenseNumber: { type: String, trim: true },
    tinNumber: { type: String, trim: true },
    documents: [
      {
        documentType: {
          type: String,
          enum: ['trade_license', 'tin_certificate', 'nid_card', 'utility_bill'],
          required: true,
        },
        documentNumber: { type: String, trim: true },
        documentUrl: { type: String, required: true },
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    status: {
      type: String,
      enum: ['pending', 'under_review', 'approved', 'rejected', 'needs_info'],
      default: 'pending',
    },
    reviewerNotes: { type: String },
    reviewedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    reviewedAt: { type: Date },
    history: [
      {
        action: { type: String, required: true },
        performedBy: { type: Schema.Types.Mixed },
        performedByRole: { type: String },
        notes: { type: String },
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true,
  }
);

verificationApplicationSchema.index({ status: 1, createdAt: -1 });

export const VerificationApplication = model<IVerificationApplication>(
  'VerificationApplication',
  verificationApplicationSchema
);
