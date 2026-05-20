import * as repository from "./product.repository";

import {
  createProductSchema,
  updateProductSchema,
} from "./product.schema";

import { AppError } from "@/lib/errors";

// GET ALL

export async function getProducts(
  query: {
    page?: string;
    limit?: string;
    search?: string;
    categoryId?: string;
  }
) {
  const page =
    Number(query.page) || 1;

  const limit =
    Number(query.limit) || 10;

  const search =
    query.search;

  const categoryId =
    query.categoryId
      ? Number(query.categoryId)
      : undefined;

  return repository.findAllProducts({
    page,
    limit,
    search,
    categoryId,
  });
}

// GET BY ID

export async function getProductById(
  id: number
) {
  const product =
    await repository.findProductById(id);

  if (!product) {
    throw new AppError(
      "Product not found",
      404
    );
  }

  return product;
}

// CREATE

export async function createProduct(
  data: unknown
) {
  const validated =
    createProductSchema.parse(data);

  return repository.createProduct(
    validated
  );
}

// UPDATE

export async function updateProduct(
  id: number,
  data: unknown
) {
  const validated =
    updateProductSchema.parse(data);

  return repository.updateProduct(
    id,
    validated
  );
}

// DELETE

export async function deleteProduct(
  productId: number,
  currentUserId: number,
  role: string
) {
  const product =
    await repository.findProductById(
      productId
    );

  if (!product) {
    throw new AppError(
      "Product not found",
      404
    );
  }

  // ADMIN CAN DELETE ANYTHING

  if (role === "admin") {
    return repository.deleteProduct(
      productId
    );
  }

  // USER CAN DELETE ONLY OWN PRODUCT

  if (
    product.userId !== currentUserId
  ) {
    throw new AppError(
      "Forbidden",
      403
    );
  }

  return repository.deleteProduct(
    productId
  );
}