import { Schema, model } from 'mongoose';
import { IComplaint } from './complaint.interface';

const complaintSchema = new Schema<IComplaint>(
  {
    targetType: { type: String, enum: ['product', 'merchant'], required: true },
    targetId: { type: Schema.Types.ObjectId, required: true },
    reporterId: { type: Schema.Types.ObjectId, ref: 'User' },
    reporterName: { type: String, required: true },
    reporterPhone: { type: String },
    reporterEmail: { type: String },
    reason: { type: String, required: true },
    description: { type: String, required: true },
    evidenceUrls: [{ type: String }],
    status: {
      type: String,
      enum: ['open', 'investigating', 'resolved', 'dismissed'],
      default: 'open',
    },
    moderatorNotes: { type: String },
    assignedModeratorId: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  {
    timestamps: true,
  }
);

complaintSchema.index({ status: 1, createdAt: -1 });
complaintSchema.index({ targetType: 1, targetId: 1 });

export const Complaint = model<IComplaint>('Complaint', complaintSchema);
