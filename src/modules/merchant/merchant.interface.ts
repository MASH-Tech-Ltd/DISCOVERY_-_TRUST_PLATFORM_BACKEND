import { Document, Types } from 'mongoose';

export type VerificationStatus =
  | 'unverified'
  | 'pending'
  | 'basic_verified'
  | 'enhanced_verified'
  | 'rejected';

export type VerificationBadge =
  | 'phone_verified'
  | 'trade_license_verified'
  | 'trusted_merchant'
  | 'physical_store_verified'
  | 'manual_verified';

export interface IPublicContactMethods {
  phone?: string;
  whatsapp?: string;
  messengerUrl?: string;
  websiteUrl?: string;
  email?: string;
}

export interface IBusinessAddress {
  division: string;
  district: string;
  thana?: string;
  fullAddress?: string;
}

export interface IMerchant extends Document {
  _id: Types.ObjectId;
  ownerUserId: Types.ObjectId;
  businessName: string;
  slug: string;
  tagline?: string;
  description?: string;
  logo?: {
    public_id?: string;
    secure_url?: string;
  };
  banner?: {
    public_id?: string;
    secure_url?: string;
  };
  businessCategoryIds: Types.ObjectId[];
  publicContactMethods: IPublicContactMethods;
  address: IBusinessAddress;
  verificationStatus: VerificationStatus;
  verificationBadges: VerificationBadge[];
  tradeLicenseNumber?: string;
  verifiedAt?: Date;
  isFeatured?: boolean;
  isSponsored?: boolean;
  accountStatus: 'active' | 'suspended';
  stats: {
    totalProducts: number;
    totalInquiries: number;
    contactClicks: number;
    profileViews: number;
    ratingAverage: number;
    ratingCount: number;
  };
  createdAt: Date;
  updatedAt: Date;
}
