import { expect, test } from "@playwright/test";

test.describe("Phase 0 smoke", () => {
  test("home page renders in ID and switches to EN", async ({ page }) => {
    await page.goto("/id");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Arsitektur Web & API Terintegrasi"
    );

    await page.getByRole("link", { name: "EN" }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Integrated Web & API Architecture"
    );
  });

  test("admin login page renders Better Auth form", async ({ page }) => {
    await page.goto("/id/admin/login");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Masuk ke Akun");
    await expect(page.getByLabel("Alamat Email")).toBeVisible();
    await expect(page.getByLabel("Kata Sandi")).toBeVisible();
  });
});

