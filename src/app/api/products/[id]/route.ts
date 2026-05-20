import { NextRequest } from "next/server";

import * as service from
  "@/features/products/product.service";

import {
  successResponse,
  errorResponse,
} from "@/lib/api-response";

import { AppError } from "@/lib/errors";

// GET /api/products/:id

export async function GET(
  req: NextRequest,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    const { id } =
      await context.params;

    const data =
      await service.getProductById(
        Number(id)
      );

    return successResponse(data);

  } catch (error: any) {
    if (error instanceof AppError) {
      return errorResponse(
        error.message,
        error.statusCode,
      );
    }

    return errorResponse();
  }
}

// PATCH /api/products/:id

export async function PATCH(
  req: NextRequest,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    const { id } =
      await context.params;

    const body = await req.json();

    await service.updateProduct(
      Number(id),
      body
    );

    return successResponse(null);

  } catch (error: any) {
    return errorResponse(
      error.message,
      error.statusCode || 500,
      error.errors || null
    );
  }
}

// DELETE /api/products/:id

export async function DELETE(
  req: NextRequest,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    const { id } =
      await context.params;

    // FAKE AUTH

    const userId = Number(
      req.headers.get("x-user-id")
    );

    const role =
      req.headers.get("x-user-role");

    await service.deleteProduct(
      Number(id),
        userId,
        role || "user"
    );

    return successResponse(null);

  } catch (error: any) {
    return errorResponse(
      error.message,
      error.statusCode || 500
    );
  }
}