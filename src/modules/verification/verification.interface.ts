import { Document, Types } from 'mongoose';

export type VerificationApplicationStatus = 'pending' | 'under_review' | 'approved' | 'rejected' | 'needs_info';

export interface IVerificationDocument {
  documentType: 'trade_license' | 'tin_certificate' | 'nid_card' | 'utility_bill';
  documentNumber?: string;
  documentUrl: string;
  uploadedAt: Date;
}

export interface IVerificationAuditEntry {
  action: 'submitted' | 'status_changed' | 'notes_added';
  performedBy: Types.ObjectId | string;
  performedByRole: string;
  notes?: string;
  timestamp: Date;
}

export interface IVerificationApplication extends Document {
  _id: Types.ObjectId;
  merchantId: Types.ObjectId;
  businessName: string;
  tradeLicenseNumber?: string;
  tinNumber?: string;
  documents: IVerificationDocument[];
  status: VerificationApplicationStatus;
  reviewerNotes?: string;
  reviewedBy?: Types.ObjectId;
  reviewedAt?: Date;
  history: IVerificationAuditEntry[];
  createdAt: Date;
  updatedAt: Date;
}
