import { Schema, model } from 'mongoose';
import slugify from 'slugify';
import { IMerchant } from './merchant.interface';

const merchantSchema = new Schema<IMerchant>(
  {
    ownerUserId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    businessName: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    tagline: { type: String, trim: true },
    description: { type: String, trim: true },
    logo: {
      public_id: { type: String },
      secure_url: { type: String },
    },
    banner: {
      public_id: { type: String },
      secure_url: { type: String },
    },
    businessCategoryIds: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
    publicContactMethods: {
      phone: { type: String, trim: true },
      whatsapp: { type: String, trim: true },
      messengerUrl: { type: String, trim: true },
      websiteUrl: { type: String, trim: true },
      email: { type: String, lowercase: true, trim: true },
    },
    address: {
      division: { type: String, default: 'Dhaka' },
      district: { type: String, default: 'Dhaka' },
      thana: { type: String },
      fullAddress: { type: String },
    },
    verificationStatus: {
      type: String,
      enum: ['unverified', 'pending', 'basic_verified', 'enhanced_verified', 'rejected'],
      default: 'unverified',
    },
    verificationBadges: [{ type: String }],
    tradeLicenseNumber: { type: String, default: 'None', trim: true },
    verifiedAt: { type: Date },
    isFeatured: { type: Boolean, default: false },
    isSponsored: { type: Boolean, default: false },
    accountStatus: { type: String, enum: ['active', 'suspended'], default: 'active' },
    stats: {
      totalProducts: { type: Number, default: 0 },
      totalInquiries: { type: Number, default: 0 },
      contactClicks: { type: Number, default: 0 },
      profileViews: { type: Number, default: 0 },
      ratingAverage: { type: Number, default: 0 },
      ratingCount: { type: Number, default: 0 },
    },
  },
  {
    timestamps: true,
  }
);

merchantSchema.pre('validate', function (next) {
  if (this.businessName && !this.slug) {
    this.slug = slugify(this.businessName, { lower: true, strict: true }) + '-' + Math.floor(1000 + Math.random() * 9000);
  }
  next();
});

merchantSchema.index({ 'address.district': 1, verificationStatus: 1 });
merchantSchema.index({ businessCategoryIds: 1 });
merchantSchema.index({ verificationStatus: 1 });
merchantSchema.index({ isFeatured: 1, isSponsored: 1 });

export const Merchant = model<IMerchant>('Merchant', merchantSchema);
