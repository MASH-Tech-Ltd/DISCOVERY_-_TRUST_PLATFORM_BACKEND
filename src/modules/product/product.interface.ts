import { Document, Types } from 'mongoose';

export type ProductStockStatus = 'in_stock' | 'out_of_stock' | 'pre_order';
export type ProductCondition = 'New' | 'Refurbished' | 'Used';
export type ProductModerationStatus = 'pending' | 'approved' | 'rejected' | 'hidden';

export interface IProductImage {
  public_id: string;
  secure_url: string;
  isPrimary?: boolean;
}

export interface IProductSpecification {
  group?: string;
  name: string;
  value: string;
}

export interface IProductVariant {
  name: string;
  options: string[];
  priceDifference?: number;
}

export interface IProduct extends Document {
  _id: Types.ObjectId;
  merchantId: Types.ObjectId;
  title: string;
  slug: string;
  shortDescription?: string;
  description: string;
  categoryId: Types.ObjectId;
  images: IProductImage[];
  price: number;
  originalPrice?: number;
  isNegotiable?: boolean;
  currency: 'BDT';
  stockStatus: ProductStockStatus;
  condition: ProductCondition;
  moderationStatus: ProductModerationStatus;
  brand?: string;
  specifications: IProductSpecification[];
  variants?: IProductVariant[];
  tags: string[];
  searchTerms: {
    bangla: string[];
    english: string[];
    banglish: string[];
  };
  isFeatured?: boolean;
  isSponsored?: boolean;
  viewCount: number;
  impressionCount: number;
  inquiryCount: number;
  upvotes?: number;
  downvotes?: number;
  upvotedBy?: Types.ObjectId[];
  downvotedBy?: Types.ObjectId[];
  ratingAverage?: number;
  ratingCount?: number;
  createdAt: Date;
  updatedAt: Date;
}
