import { NextRequest } from "next/server";

import * as service from
  "@/features/categories/category.service";

import {
  successResponse,
  errorResponse,
} from "@/lib/api-response";

import { AppError } from "@/lib/errors";

// GET /api/categories/:id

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
      await service.getCategoryById(
        Number(id)
      );

    return successResponse(data);

  } catch (error: any) {
    if (error instanceof AppError) {
      return errorResponse(
        error.message,
        error.statusCode
      );
    }

    return errorResponse();
  }
}

// PATCH /api/categories/:id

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

    await service.updateCategory(
      Number(id),
      body
    );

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

// DELETE /api/categories/:id

export async function DELETE(
  req: NextRequest,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    const { id } =
      await context.params;

    await service.deleteCategory(
      Number(id)
    );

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
