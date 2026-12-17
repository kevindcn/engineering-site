import { serve } from "@hono/node-server";
import { createApp } from "./app.js";
import { createAuth } from "./auth/auth.js";
import { parseApiEnv } from "./config/env.js";
import { createDb } from "./db/index.js";

const env = parseApiEnv(process.env);
const { db } = createDb(env.DATABASE_URL);
const auth = createAuth(db, env);
const app = createApp({ env, auth });

serve(
  {
    fetch: app.fetch,
    port: env.PORT,
  },
  (info) => {
    console.log(`API server listening on http://localhost:${info.port}`);
  }
);

