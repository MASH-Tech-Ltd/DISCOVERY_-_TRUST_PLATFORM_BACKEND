import { Category } from './category.model';
import { AppError } from '../../helpers/globalErrorHandler';
import { deleteCloudinaryFromUrl } from '../../helpers/cloudinary';

const getAllCategories = async (includeInactive = false) => {
  const filter = includeInactive ? {} : { status: 'active' };
  const categories = await Category.find(filter)
    .populate('parentCategoryId', 'name slug')
    .sort({ sortOrder: 1, 'name.en': 1 });

  return categories;
};

const getCategoryBySlug = async (slug: string) => {
  const category = await Category.findOne({ slug: slug.toLowerCase() })
    .populate('parentCategoryId', 'name slug');

  if (!category) {
    throw new AppError('Category not found', 404);
  }

  return category;
};

const createCategory = async (payload: any) => {
  const existing = await Category.findOne({
    $or: [{ 'name.en': payload.name.en }, { 'name.bn': payload.name.bn }],
  });

  if (existing) {
    throw new AppError('A category with this name already exists', 409);
  }

  const category = new Category(payload);
  await category.save();
  return category;
};

const updateCategory = async (id: string, payload: any) => {
  const category = await Category.findById(id);
  if (!category) {
    throw new AppError('Category not found', 404);
  }

  if (payload.icon && category.icon && category.icon !== payload.icon) {
    deleteCloudinaryFromUrl(category.icon, 'image').catch((err) =>
      console.error('Failed to delete old category icon from Cloudinary:', err)
    );
  }

  Object.assign(category, payload);
  await category.save();
  return category;
};

const deleteCategory = async (id: string) => {
  const category = await Category.findById(id);
  if (!category) {
    throw new AppError('Category not found', 404);
  }

  if (category.icon) {
    deleteCloudinaryFromUrl(category.icon, 'image').catch((err) =>
      console.error('Failed to delete category icon on deletion from Cloudinary:', err)
    );
  }

  await Category.deleteOne({ _id: id });
  return { success: true };
};

export const CategoryService = {
  getAllCategories,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
};
