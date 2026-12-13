import { Document, Types } from 'mongoose';

export type AnalyticsEventType = 'product_view' | 'profile_view' | 'contact_click' | 'inquiry_submit' | 'search';

export interface IAnalyticsEvent extends Document {
  _id: Types.ObjectId;
  eventType: AnalyticsEventType;
  targetId?: Types.ObjectId;
  merchantId?: Types.ObjectId;
  metadata?: Record<string, any>;
  ipAddress?: string;
  createdAt: Date;
}
