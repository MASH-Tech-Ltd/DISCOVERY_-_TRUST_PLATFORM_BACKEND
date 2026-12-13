import { Schema, model } from 'mongoose';
import slugify from 'slugify';
import { ICategory } from './category.interface';

const categorySchema = new Schema<ICategory>(
  {
    name: {
      en: { type: String, required: true, trim: true },
      bn: { type: String, required: true, trim: true },
    },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    icon: { type: String },
    parentCategoryId: { type: Schema.Types.ObjectId, ref: 'Category', default: null },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    sortOrder: { type: Number, default: 0 },
    productCount: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

categorySchema.pre('validate', function (next) {
  if (this.name?.en && !this.slug) {
    this.slug = slugify(this.name.en, { lower: true, strict: true });
  }
  next();
});

categorySchema.index({ parentCategoryId: 1, sortOrder: 1 });
categorySchema.index({ status: 1 });

export const Category = model<ICategory>('Category', categorySchema);
