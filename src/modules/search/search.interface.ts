import { Document, Types } from 'mongoose';

export interface ISearchDictionary extends Document {
  _id: Types.ObjectId;
  normalizedTerm: string;
  banglaTerms: string[];
  englishTerms: string[];
  banglishTerms: string[];
  synonyms: string[];
  categoryIds: Types.ObjectId[];
  isActive: boolean;
  createdBy?: Types.ObjectId;
  updatedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUnknownSearchTerm extends Document {
  _id: Types.ObjectId;
  normalizedTerm: string;
  originalQueries: string[];
  hitCount: number;
  lastSearchedAt: Date;
  status: 'pending' | 'resolved' | 'ignored';
  resolvedDictionaryId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
