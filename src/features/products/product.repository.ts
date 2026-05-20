import { db } from "@/db/client";

import {
  products,
} from "@/db/schema";

import {
  eq,
  like,
  and,
  count,
} from "drizzle-orm";

// GET ALL

export async function findAllProducts(
  options: {
    page: number;
    limit: number;
    search?: string;
    categoryId?: number;
  }
) {
  const {
    page,
    limit,
    search,
    categoryId,
  } = options;

  const offset =
    (page - 1) * limit;

  const conditions = [];

  // SEARCH

  if (search) {
    conditions.push(
      like(
        products.name,
        `%${search}%`
      )
    );
  }

  // CATEGORY FILTER

  if (categoryId) {
    conditions.push(
      eq(
        products.categoryId,
        categoryId
      )
    );
  }

  const whereCondition =
    conditions.length > 0
      ? and(...conditions)
      : undefined;

  // DATA

  const data = await db
    .select()
    .from(products)
    .where(whereCondition)
    .limit(limit)
    .offset(offset);

  // TOTAL

  const totalResult =
    await db
      .select({
        count: count(),
      })
      .from(products)
      .where(whereCondition);

  const total =
    totalResult[0].count;

  return {
    data,

    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(
        total / limit
      ),
    },
  };
}

// GET BY ID

export async function findProductById(
  id: number
) {
  const data = await db
    .select()
    .from(products)
    .where(eq(products.id, id));

  return data[0];
}

// CREATE

export async function createProduct(
  data: {
  name: string;
  description?: string;
  price: number;
  stock: number;
  categoryId: number;
  userId: number;
}
) {
  return db.insert(products).values({
    name: data.name,
    description: data.description,
    price: String(data.price),
    stock: data.stock,
    categoryId: data.categoryId,

    // TEMP FIX
    // because schema requires userId
    userId: data.userId,
  });
}

// UPDATE

export async function updateProduct(
  id: number,
  data: Partial<{
    name: string;
    description?: string;
    price: number;
    stock: number;
    categoryId: number;
  }>
) {
  return db
    .update(products)
    .set({
      ...data,

      price:
        data.price !== undefined
          ? String(data.price)
          : undefined,
    })
    .where(eq(products.id, id));
}

// DELETE

export async function deleteProduct(
  id: number
) {
  return db
    .delete(products)
    .where(eq(products.id, id));
}