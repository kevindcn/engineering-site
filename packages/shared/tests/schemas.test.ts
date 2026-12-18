import { describe, expect, it } from "vitest";
import { signInSchema, signUpSchema } from "../src/index.js";

describe("shared auth schemas", () => {
  it("validates and trims a valid sign-in payload", () => {
    const parsed = signInSchema.safeParse({
      email: "  admin@example.com  ",
      password: "Password123!",
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.email).toBe("admin@example.com");
    }
  });

  it("rejects empty name on sign-up", () => {
    const parsed = signUpSchema.safeParse({
      name: "   ",
      email: "user@example.com",
      password: "Password123!",
    });
    expect(parsed.success).toBe(false);
  });
});

