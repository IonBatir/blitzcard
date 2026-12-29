import { expect, Page, test } from "@playwright/test";

import { signUp } from "./helpers";

async function createCard(
  page: Page,
  card: { word: string; gender?: string; translation: string; sentence: string },
) {
  await page.goto("/create");
  await page.getByLabel("German Word / Phrase").fill(card.word);
  if (card.gender) {
    await page.getByLabel("Gender / Type").selectOption(card.gender);
  }
  await page.getByLabel("English Translation").fill(card.translation);
  await page.getByLabel("Example Sentence in German").fill(card.sentence);
  await page.getByRole("button", { name: "Add Card" }).click();
  await expect(page.getByText("Card successfully added!")).toBeVisible();
}

const foot = {
  word: "Fuß",
  gender: "der",
  translation: "foot",
  sentence: "Mein Fuß tut weh.",
};

test("a new user can create a card, play it and delete it", async ({ page }) => {
  await signUp(page);
  await createCard(page, foot);

  await page.goto("/");
  await expect(page.getByText("Mein _____ tut weh.")).toBeVisible();
  await page.getByRole("button", { name: "Letters" }).click();
  await expect(page.getByText("_ _ _", { exact: true })).toBeVisible();

  await page.getByLabel("Guess the word").fill("fuss");
  await page.getByLabel("Guess the word").press("Enter");
  await expect(page.getByText("Correct!")).toBeVisible();

  await page.getByRole("link", { name: "Library" }).click();
  await expect(page.getByText("My Library (1)")).toBeVisible();
  await expect(page.getByText("Correct: 1")).toBeVisible();

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete Fuß" }).click();
  await expect(page.getByText("My Library (0)")).toBeVisible();
});

test("a wrong guess turns the card and the next one starts face up", async ({
  page,
}) => {
  await signUp(page);
  await createCard(page, foot);
  await createCard(page, {
    word: "Äpfel",
    translation: "apples",
    sentence: "Äpfel sind gesund.",
  });

  await page.goto("/");
  await page.getByLabel("Guess the word").fill("Quatsch");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText(/The correct word was/)).toBeVisible();
  await expect(page.locator(".transform-style-3d")).toHaveClass(/rotate-y-180/);

  await page.getByRole("button", { name: "Next Card" }).click();
  await expect(page.getByLabel("Guess the word")).toBeEmpty();
  await expect(page.locator(".transform-style-3d")).not.toHaveClass(
    /rotate-y-180/,
  );
  await expect(page.getByText(/_____/)).toBeVisible();
});

test("an image can be uploaded, but not another type of file", async ({
  page,
}) => {
  await signUp(page);
  await page.goto("/create");
  const input = page.getByLabel("Upload an image");

  await input.setInputFiles({
    name: "notes.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("no image"),
  });
  await expect(page.getByText("Please choose an image.")).toBeVisible();

  await input.setInputFiles({
    name: "dot.svg",
    mimeType: "image/svg+xml",
    buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>'),
  });
  await expect(page.getByText("File successfully uploaded!")).toBeVisible();
});

test("a wrong password gets a clear message", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Email address").fill("nobody@example.com");
  await page.getByLabel("Password", { exact: true }).fill("wrong-password");
  await page.getByRole("button", { name: "Sign In", exact: true }).click();
  await expect(
    page.getByText("The email or password is not correct."),
  ).toBeVisible();
});
