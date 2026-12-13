import { Schema, model } from 'mongoose';
import { IAnalyticsEvent } from './analytics.interface';

const analyticsEventSchema = new Schema<IAnalyticsEvent>(
  {
    eventType: {
      type: String,
      enum: ['product_view', 'profile_view', 'contact_click', 'inquiry_submit', 'search'],
      required: true,
    },
    targetId: { type: Schema.Types.ObjectId },
    merchantId: { type: Schema.Types.ObjectId, ref: 'Merchant' },
    metadata: { type: Schema.Types.Mixed },
    ipAddress: { type: String },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

analyticsEventSchema.index({ eventType: 1, createdAt: -1 });
analyticsEventSchema.index({ merchantId: 1, eventType: 1, createdAt: -1 });

export const AnalyticsEvent = model<IAnalyticsEvent>('AnalyticsEvent', analyticsEventSchema);
