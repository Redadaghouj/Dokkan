import express from 'express';
import {
  createCategory,
  listCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from '../controllers/category.controller.ts';

const categoryRouter = express.Router();

categoryRouter.route('/').get(listCategories).post(createCategory);
categoryRouter
  .route('/:id')
  .get(getCategoryById)
  .patch(updateCategory)
  .delete(deleteCategory);

export default categoryRouter;
