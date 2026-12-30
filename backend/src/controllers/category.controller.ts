import type { RequestHandler } from 'express';
import {
  createCategoryService,
  listCategoriesService,
  getCategoryByIdService,
  updateCategoryService,
  deleteCategoryService,
} from '../services/category.service.ts';
import mongoose from 'mongoose';

export const listCategories: RequestHandler = async (req, res) => {
  const page: number = Number(req.query.page) || 1;
  const limit: number = Number(req.query.limit) || 10;
  const categories = await listCategoriesService(page, limit);
  res.status(200).json({ page, count: categories.length, data: categories });
};

export const getCategoryById: RequestHandler = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isObjectIdOrHexString(id)) {
    res.status(400).json({ message: 'Invalid category ID.' });
    return;
  }
  const category = await getCategoryByIdService(id);
  if (!category) {
    res.status(404).json({ message: `No category found for ID ${id}.` });
    return;
  }
  res.status(200).json({ data: category });
};

export const createCategory: RequestHandler = async (req, res) => {
  const name = req.body?.name;
  if (typeof name !== 'string' || !name.trim()) {
    res.status(400).json({ message: 'Category name is required.' });
    return;
  }
  const category = await createCategoryService(name);
  res.status(201).json({ data: category });
};

export const updateCategory: RequestHandler = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isObjectIdOrHexString(id)) {
    res.status(400).json({ message: 'Invalid category ID.' });
    return;
  }
  const name = req.body?.name;
  if (typeof name !== 'string' || !name.trim()) {
    res.status(400).json({ message: 'Category name is required.' });
    return;
  }
  const updatedCategory = await updateCategoryService(id, name);
  if (!updatedCategory) {
    res.status(404).json({ message: `No category found for ID ${id}.` });
    return;
  }
  res.status(200).json({ data: updatedCategory });
};

export const deleteCategory: RequestHandler = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isObjectIdOrHexString(id)) {
    res.status(400).json({ message: 'Invalid category ID.' });
    return;
  }
  const deletedCategory = await deleteCategoryService(id);
  if (!deletedCategory) {
    res.status(404).json({ message: `No category found for ID ${id}.` });
    return;
  }
  res.status(204).json();
};
