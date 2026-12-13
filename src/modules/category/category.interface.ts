import { Document, Types } from 'mongoose';

export interface ICategory extends Document {
  _id: Types.ObjectId;
  name: {
    en: string;
    bn: string;
  };
  slug: string;
  icon?: string;
  parentCategoryId?: Types.ObjectId | null;
  status: 'active' | 'inactive';
  sortOrder: number;
  productCount: number;
  createdAt: Date;
  updatedAt: Date;
}
