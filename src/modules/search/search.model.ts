import { Schema, model } from 'mongoose';
import { ISearchDictionary, IUnknownSearchTerm } from './search.interface';

const searchDictionarySchema = new Schema<ISearchDictionary>(
  {
    normalizedTerm: { type: String, required: true, unique: true, lowercase: true, trim: true },
    banglaTerms: [{ type: String, required: true, trim: true }],
    englishTerms: [{ type: String, required: true, lowercase: true, trim: true }],
    banglishTerms: [{ type: String, required: true, lowercase: true, trim: true }],
    synonyms: [{ type: String, lowercase: true, trim: true }],
    categoryIds: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
    isActive: { type: Boolean, default: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  {
    timestamps: true,
  }
);

searchDictionarySchema.index({ banglaTerms: 1 });
searchDictionarySchema.index({ englishTerms: 1 });
searchDictionarySchema.index({ banglishTerms: 1 });
searchDictionarySchema.index({ synonyms: 1 });

export const SearchDictionary = model<ISearchDictionary>('SearchDictionary', searchDictionarySchema);

const unknownSearchTermSchema = new Schema<IUnknownSearchTerm>(
  {
    normalizedTerm: { type: String, required: true, unique: true, lowercase: true, trim: true },
    originalQueries: [{ type: String, trim: true }],
    hitCount: { type: Number, default: 1 },
    lastSearchedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['pending', 'resolved', 'ignored'], default: 'pending' },
    resolvedDictionaryId: { type: Schema.Types.ObjectId, ref: 'SearchDictionary' },
  },
  {
    timestamps: true,
  }
);

unknownSearchTermSchema.index({ hitCount: -1, lastSearchedAt: -1 });
unknownSearchTermSchema.index({ status: 1 });

export const UnknownSearchTerm = model<IUnknownSearchTerm>('UnknownSearchTerm', unknownSearchTermSchema);
