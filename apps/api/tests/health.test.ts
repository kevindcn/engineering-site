import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("GET /health", () => {
  const app = createApp({
    env: { TRUSTED_ORIGINS: ["http://localhost:3000"] },
    auth: {
      handler: async () => new Response(JSON.stringify({ ok: true }), { status: 200 }),
    },
  });

  it("returns 200 with standard { data, error } envelope", async () => {
    const res = await app.request("/health");
    expect(res.status).toBe(200);

    const json = (await res.json()) as {
      data: { status: string; timestamp: string } | null;
      error: unknown;
    };
    expect(json.error).toBeNull();
    expect(json.data?.status).toBe("ok");
    expect(typeof json.data?.timestamp).toBe("string");
  });

  it("returns 404 with standard error envelope for unknown route", async () => {
    const res = await app.request("/unknown-route");
    expect(res.status).toBe(404);

    const json = (await res.json()) as {
      data: unknown;
      error: { code: string; message: string } | null;
    };
    expect(json.data).toBeNull();
    expect(json.error?.code).toBe("NOT_FOUND");
  });

  it("forwards /api/auth/* to Better Auth handler with CORS credentials", async () => {
    const res = await app.request("/api/auth/get-session", {
      headers: { Origin: "http://localhost:3000" },
    });
    expect(res.status).toBe(200);
    expect(res.headers.get("access-control-allow-origin")).toBe("http://localhost:3000");
    expect(res.headers.get("access-control-allow-credentials")).toBe("true");
  });
});

