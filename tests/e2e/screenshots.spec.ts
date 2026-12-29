import { APIRequestContext, expect, test } from "@playwright/test";

import { signUp } from "./helpers";
import * as pictures from "./illustrations";

// Writes the README images from example cards: npm run screenshots

const PROJECT = "demo-blitzcard";

// word, gender, translation, sentence, picture, priority, correct, incorrect
const CARDS = [
  ["Haus", "das", "house", "Das Haus hat ein rotes Dach.", "house", 10, 1, 4],
  ["Apfel", "der", "apple", "Ich esse jeden Tag einen Apfel.", "apple", 5, 4, 2],
  ["Sonne", "die", "sun", "Heute scheint die Sonne.", "sun", 1, 7, 0],
  ["Baum", "der", "tree", "Der Baum ist sehr alt.", "tree", 2, 6, 1],
  ["Fisch", "der", "fish", "Der Fisch schwimmt im See.", "fish", 6, 3, 3],
  ["Buch", "das", "book", "Sie liest ein spannendes Buch.", "book", 0, 9, 1],
] as const;

async function seed(request: APIRequestContext, email: string) {
  // The emulators accept "Bearer owner" as an administrator
  const headers = { Authorization: "Bearer owner" };
  const accounts = await request.post(
    `http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/projects/${PROJECT}/accounts:lookup`,
    { headers, data: { email: [email] } },
  );
  const uid = (await accounts.json()).users[0].localId;

  for (const [index, card] of CARDS.entries()) {
    const [word, gender, translation, exampleSentence, picture] = card;
    const text = {
      word,
      gender,
      translation,
      exampleSentence,
      imageUrl: pictures[picture],
    };
    const numbers = {
      priorityScore: card[5],
      correctCount: card[6],
      incorrectCount: card[7],
      createdAt: index,
      lastReviewedAt: index,
    };
    const fields = {
      ...Object.fromEntries(
        Object.entries(text).map(([k, v]) => [k, { stringValue: v }]),
      ),
      ...Object.fromEntries(
        Object.entries(numbers).map(([k, v]) => [k, { doubleValue: v }]),
      ),
    };
    const response = await request.patch(
      `http://127.0.0.1:8080/v1/projects/${PROJECT}/databases/(default)/documents/users/${uid}/cards/c${index}`,
      { headers, data: { fields } },
    );
    expect(response.ok()).toBe(true);
  }
}

test("README screenshots", async ({ page, request }) => {
  // Always pick the first card
  await page.addInitScript(() => {
    Math.random = () => 0;
  });
  const email = await signUp(page);
  await seed(request, email);

  const shoot = async (name: string) => {
    // Show the example address instead of the generated one
    const address = page.getByText(email);
    if (await address.isVisible()) {
      await address.evaluate((el) => (el.textContent = "ana@example.com"));
    }
    await page.screenshot({
      path: `docs/screenshots/${name}.png`,
      animations: "disabled",
    });
  };

  await page.goto("/");
  await page.getByRole("button", { name: "Gender" }).click();
  await page.getByRole("button", { name: "First Letter" }).click();
  await expect(page.getByText("H _ _ _")).toBeVisible();
  await shoot("play");

  await page.getByLabel("Guess the word").fill("Hase");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Incorrect", { exact: true }).last()).toBeVisible();
  await shoot("answer");

  await page.goto("/library");
  await expect(page.getByText("My Library (6)")).toBeVisible();
  await expect(page.getByRole("img")).toHaveCount(CARDS.length);
  await shoot("library");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByLabel("Guess the word")).toBeAttached();
  await shoot("mobile");
});
