import { z } from "zod";

export const createProductSchema =
  z.object({
    name: z.string().min(1),

    description: z.string().optional(),

    price: z.number().positive(),

    stock: z.number().int().min(0),

    categoryId: z
      .number()
      .int()
      .positive(),

    userId: z
      .number()
      .int()
      .positive(),
  });

export const updateProductSchema =
  createProductSchema
    .partial()
    .omit({
      userId: true,
    });