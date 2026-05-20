export function successResponse(
  data: unknown = null,
  status = 200
) {
  return new Response(
    JSON.stringify({
      success: true,
      data,
    }),
    {
      status,
      headers: {
        "Content-Type":
          "application/json",
      },
    }
  );
}

export function errorResponse(
  message = "Something went wrong",
  status = 500,
  errors: unknown = null
) {
  return new Response(
    JSON.stringify({
      success: false,
      message,
      errors,
    }),
    {
      status,
      headers: {
        "Content-Type":
          "application/json",
      },
    }
  );
}