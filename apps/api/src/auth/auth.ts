import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin } from "better-auth/plugins";
import type { ApiEnv } from "../config/env.js";
import type { Database } from "../db/index.js";
import * as schema from "../db/schema.js";

export function createAuth(db: Database, env: ApiEnv) {
  return betterAuth({
    database: drizzleAdapter(db, {
      provider: "pg",
      schema,
    }),
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    trustedOrigins: env.TRUSTED_ORIGINS,
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
    },
    plugins: [
      admin({
        defaultRole: "visitor",
        adminRoles: ["admin"],
      }),
    ],
  });
}

export type AuthInstance = ReturnType<typeof createAuth>;

