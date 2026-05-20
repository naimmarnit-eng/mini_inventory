import { NextRequest } from "next/server";
import { ZodError } from "zod";

import * as service from
  "@/features/categories/category.service";

import {
  successResponse,
  errorResponse,
} from "@/lib/api-response";

// GET /api/categories

export async function GET() {
  try {
    const data =
      await service.getCategories();

    return successResponse(data);

  } catch (error: any) {

  if (error instanceof ZodError) {
    return errorResponse(
      "Validation failed",
      400,
      error.flatten()
    );
  }

  return errorResponse(
    error.message,
    error.statusCode || 500
  );
}
}


// POST /api/categories

export async function POST(
  req: NextRequest
) {
  try {
    const body = await req.json();

    await service.createCategory(body);

    return successResponse(
      null,
      201
);

  }catch (error: any) {

  if (error instanceof ZodError) {
    return errorResponse(
      "Validation failed",
      400,
      error.flatten()
    );
  }

  return errorResponse(
    error.message,
    error.statusCode || 500
  );
}
}
