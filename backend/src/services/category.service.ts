import Category from '../models/category.model.ts';
import slugify from 'slugify';

export const listCategoriesService = (page: number, limit: number) => {
  const skip: number = (page - 1) * limit;
  return Category.find({})
    .skip(skip)
    .limit(limit)
    .sort({ name: 1 })
    .collation({ locale: 'en', strength: 2 });
};

export const getCategoryByIdService = (id: string | string[]) => {
  return Category.findById(id);
};

export const createCategoryService = (name: string) => {
  return Category.create({ name, slug: slugify(name) });
};

export const updateCategoryService = (id: string | string[], name: string) => {
  return Category.findOneAndUpdate(
    { _id: id },
    { name, slug: slugify(name) },
    { new: true, runValidators: true },
  );
};

export const deleteCategoryService = (id: string | string[]) => {
  return Category.findByIdAndDelete(id);
};
