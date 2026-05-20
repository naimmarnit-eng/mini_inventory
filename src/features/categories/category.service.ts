import * as repository from "./category.repository";

import {
  createCategorySchema,
  updateCategorySchema,
} from "./category.schema";

import { AppError } from "@/lib/errors";

// GET ALL

export async function getCategories() {
  return repository.findAllCategories();
}

// GET BY ID

export async function getCategoryById(
  id: number
) {
  const category =
    await repository.findCategoryById(id);

  if (!category) {
    throw new AppError(
      "Category not found",
      404
    );
  }

  return category;
}

// CREATE

export async function createCategory(
  data: unknown
) {
  const validated =
    createCategorySchema.parse(data);

  return repository.createCategory(
    validated.name
  );
}

// UPDATE

export async function updateCategory(
  id: number,
  data: unknown
) {
  const validated =
    updateCategorySchema.parse(data);

  return repository.updateCategory(
    id,
    validated
  );
}

// DELETE

export async function deleteCategory(
  id: number
) {
  return repository.deleteCategory(id);
}