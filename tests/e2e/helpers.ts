import { expect, Page } from "@playwright/test";

export async function signUp(page: Page) {
  const email = `${crypto.randomUUID()}@example.com`;
  await page.goto("/");
  await page.getByRole("button", { name: /Sign Up$/ }).click();
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password", { exact: true }).fill("correct-horse");
  await page.getByLabel("Confirm password").fill("correct-horse");
  await page.getByRole("button", { name: "Sign Up", exact: true }).click();
  await expect(page.getByText("No cards available")).toBeVisible();
  return email;
}
