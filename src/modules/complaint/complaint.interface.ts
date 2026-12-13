import { Document, Types } from 'mongoose';

export type ComplaintStatus = 'open' | 'investigating' | 'resolved' | 'dismissed';

export interface IComplaint extends Document {
  _id: Types.ObjectId;
  targetType: 'product' | 'merchant';
  targetId: Types.ObjectId;
  reporterId?: Types.ObjectId;
  reporterName: string;
  reporterPhone?: string;
  reporterEmail?: string;
  reason: string;
  description: string;
  evidenceUrls: string[];
  status: ComplaintStatus;
  moderatorNotes?: string;
  assignedModeratorId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
