import { describe, expect, it } from "vitest";
import { parseApiEnv } from "../src/config/env.js";

describe("parseApiEnv", () => {
  it("parses valid environment variables and splits TRUSTED_ORIGINS", () => {
    const parsed = parseApiEnv({
      NODE_ENV: "development",
      PORT: "4000",
      DATABASE_URL: "postgresql://user:pass@localhost:5432/db",
      BETTER_AUTH_SECRET: "a-very-long-secret-key-at-least-32-chars",
      BETTER_AUTH_URL: "http://localhost:4000",
      TRUSTED_ORIGINS: "http://localhost:3000, https://www.example.com",
    });

    expect(parsed.PORT).toBe(4000);
    expect(parsed.TRUSTED_ORIGINS).toEqual([
      "http://localhost:3000",
      "https://www.example.com",
    ]);
  });

  it("throws fast when DATABASE_URL or BETTER_AUTH_SECRET is missing or short", () => {
    expect(() =>
      parseApiEnv({
        DATABASE_URL: "",
        BETTER_AUTH_SECRET: "short",
        BETTER_AUTH_URL: "http://localhost:4000",
        TRUSTED_ORIGINS: "http://localhost:3000",
      })
    ).toThrow(/Invalid API environment variables/);
  });
});

