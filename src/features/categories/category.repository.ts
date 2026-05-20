import { db } from "@/db/client";
import { categories } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET ALL

export async function findAllCategories() {
  return db.select().from(categories);
}

// GET BY ID

export async function findCategoryById(
  id: number
) {
  const data = await db
    .select()
    .from(categories)
    .where(eq(categories.id, id));

  return data[0];
}

// CREATE

export async function createCategory(
  name: string
) {
  return db.insert(categories).values({
    name,
  });
}

// UPDATE

export async function updateCategory(
  id: number,
  data: { name?: string }
) {
  return db
    .update(categories)
    .set(data)
    .where(eq(categories.id, id));
}

// DELETE

export async function deleteCategory(
  id: number
) {
  return db
    .delete(categories)
    .where(eq(categories.id, id));
}