import type { ApiResponse } from "@repo/shared";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";
import type { AuthInstance } from "./auth/auth.js";
import type { ApiEnv } from "./config/env.js";
import { errorHandler } from "./middleware/error-handler.js";

export interface AppDependencies {
  env: Pick<ApiEnv, "TRUSTED_ORIGINS">;
  auth: Pick<AuthInstance, "handler">;
}

export function createApp({ env, auth }: AppDependencies) {
  const app = new Hono();

  app.onError(errorHandler);

  app.use("*", secureHeaders());

  app.use(
    "/api/*",
    cors({
      origin: env.TRUSTED_ORIGINS,
      allowHeaders: ["Content-Type", "Authorization"],
      allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      credentials: true,
    })
  );

  app.get("/health", (c) => {
    const payload: ApiResponse<{ status: "ok"; timestamp: string }> = {
      data: {
        status: "ok",
        timestamp: new Date().toISOString(),
      },
      error: null,
    };
    return c.json(payload, 200);
  });

  app.on(["GET", "POST"], "/api/auth/*", (c) => auth.handler(c.req.raw));

  app.notFound((c) => {
    const payload: ApiResponse<null> = {
      data: null,
      error: {
        code: "NOT_FOUND",
        message: "Endpoint not found",
      },
    };
    return c.json(payload, 404);
  });

  return app;
}

