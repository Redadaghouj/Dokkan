import { Schema, model } from 'mongoose';

const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Category name id required.'],
      index: {
        collation: { locale: 'en', strength: 2 },
      },
      unique: [true, 'A category with this name already exists.'],
      trim: true,
      minlength: [3, 'Category name must be at least 3 characters long.'],
      maxlength: [50, 'Category name must be at most 50 characters long.'],
    },
    slug: {
      type: String,
      lowercase: true,
    },
    image: String,
  },
  { timestamps: true },
);

const CategoryModel = model('Category', categorySchema);

export default CategoryModel;
