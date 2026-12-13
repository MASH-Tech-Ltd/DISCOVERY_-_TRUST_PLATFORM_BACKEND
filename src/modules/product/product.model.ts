import { Schema, model } from 'mongoose';
import { IProduct } from './product.interface';

const productSchema = new Schema<IProduct>(
  {
    merchantId: { type: Schema.Types.ObjectId, ref: 'Merchant', required: true },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, trim: true },
    description: { type: String, required: true, trim: true },
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    images: [
      {
        public_id: { type: String, required: true },
        secure_url: { type: String, required: true },
        isPrimary: { type: Boolean, default: false },
      },
    ],
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, min: 0 },
    isNegotiable: { type: Boolean, default: false },
    currency: { type: String, default: 'BDT' },
    stockStatus: {
      type: String,
      enum: ['in_stock', 'out_of_stock', 'pre_order'],
      default: 'in_stock',
    },
    condition: {
      type: String,
      enum: ['New', 'Refurbished', 'Used'],
      default: 'New',
    },
    moderationStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'hidden'],
      default: 'approved', // Auto-approved by default unless flagged
    },
    brand: { type: String, trim: true },
    specifications: [
      {
        group: { type: String },
        name: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
    variants: [
      {
        name: { type: String, required: true },
        options: [{ type: String }],
        priceDifference: { type: Number, default: 0 },
      },
    ],
    tags: [{ type: String, trim: true }],
    searchTerms: {
      bangla: [{ type: String, trim: true }],
      english: [{ type: String, trim: true }],
      banglish: [{ type: String, trim: true }],
    },
    isFeatured: { type: Boolean, default: false },
    isSponsored: { type: Boolean, default: false },
    viewCount: { type: Number, default: 0 },
    impressionCount: { type: Number, default: 0 },
    inquiryCount: { type: Number, default: 0 },
    upvotes: { type: Number, default: 0 },
    downvotes: { type: Number, default: 0 },
    upvotedBy: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    downvotedBy: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    ratingAverage: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export function generateProductSlug(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, '')
    .replace(/[\s-]+/g, '-')
    .substring(0, 80);
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `${base || 'product'}-${randomNumber}`;
}

// Pre-validate hook: generate slug from title + random number if missing
productSchema.pre('validate', function (next) {
  if (this.title && (!this.slug || this.slug.trim() === '')) {
    this.slug = generateProductSlug(this.title);
  }
  next();
});

// Pre-save hook: ensure slug is always present and updated when title changes without slug
productSchema.pre('save', function (next) {
  if (this.title && (!this.slug || this.slug.trim() === '' || (this.isModified('title') && !this.isModified('slug')))) {
    this.slug = generateProductSlug(this.title);
  }
  next();
});

// Pre-insertMany hook: generate slug from title + random number for bulk insert
productSchema.pre('insertMany', function (next, docs) {
  if (Array.isArray(docs)) {
    for (const doc of docs) {
      if (doc.title && (!doc.slug || doc.slug.trim() === '')) {
        doc.slug = generateProductSlug(doc.title);
      }
    }
  }
  next();
});

productSchema.index({ merchantId: 1, moderationStatus: 1 });
productSchema.index({ categoryId: 1, moderationStatus: 1, price: 1 });
productSchema.index({ moderationStatus: 1, isSponsored: 1, isFeatured: 1, createdAt: -1 });
productSchema.index({ tags: 1 });
productSchema.index({ 'searchTerms.english': 1 });
productSchema.index({ 'searchTerms.banglish': 1 });
productSchema.index({ title: 'text', description: 'text', brand: 'text' });

export const Product = model<IProduct>('Product', productSchema);
