import type { ApiResponse } from "@repo/shared";
import type { ErrorHandler } from "hono";
import { HTTPException } from "hono/http-exception";

export const errorHandler: ErrorHandler = (err, c) => {
  if (err instanceof HTTPException) {
    const body: ApiResponse<null> = {
      data: null,
      error: {
        code: `HTTP_${err.status}`,
        message: err.message || "Request error",
      },
    };
    return c.json(body, err.status);
  }

  console.error("[API Error]", err);

  const body: ApiResponse<null> = {
    data: null,
    error: {
      code: "INTERNAL_ERROR",
      message: "Internal server error",
    },
  };
  return c.json(body, 500);
};

