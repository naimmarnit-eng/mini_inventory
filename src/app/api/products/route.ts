import { NextRequest } from "next/server";
import { ZodError } from "zod";

import * as service from
  "@/features/products/product.service";

import {
  successResponse,
  errorResponse,
} from "@/lib/api-response";

// GET /api/products

export async function GET(
  req: NextRequest
) {
  try {
    const searchParams =
      req.nextUrl.searchParams;

    const data =
      await service.getProducts({
        page:
          searchParams.get("page") ||
          undefined,

        limit:
          searchParams.get("limit") ||
          undefined,

        search:
          searchParams.get("search") ||
          undefined,

        categoryId:
          searchParams.get(
            "categoryId"
          ) || undefined,
      });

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
// POST /api/products

export async function POST(
  req: NextRequest
) {
  try {
    const body = await req.json();

    const userId = Number(
      req.headers.get("x-user-id")
    );

    await service.createProduct({
      ...body,
      userId,
    });

    return successResponse(
      null,
      201
    );

  } catch (error: any) {
    return errorResponse(
      error.message,
      error.statusCode || 500,
      error.errors || null
    );
  }
}