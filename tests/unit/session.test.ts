import { describe, expect, it } from "vitest";

import { pickNextCard, scoreGuess } from "@/lib/session";
import { flashcard } from "./fixtures";

const first = () => 0;
const last = () => 0.999;

describe("pickNextCard", () => {
  it("returns nothing for an empty deck", () => {
    expect(pickNextCard([])).toBeNull();
  });

  it("chooses only from the five cards with the highest priority", () => {
    const cards = Array.from({ length: 10 }, (_, i) =>
      flashcard({ id: `${i}`, priorityScore: i }),
    );
    expect(pickNextCard(cards, undefined, first)?.id).toBe("9");
    expect(pickNextCard(cards, undefined, last)?.id).toBe("5");
  });

  it("does not repeat the card that was just played", () => {
    const cards = [flashcard({ id: "a" }), flashcard({ id: "b" })];
    expect(pickNextCard(cards, "a", first)?.id).toBe("b");
    expect(pickNextCard(cards, "b", first)?.id).toBe("a");
  });

  it("repeats the card when it is the only one", () => {
    expect(pickNextCard([flashcard({ id: "a" })], "a")?.id).toBe("a");
  });

  it("goes through a fully learned deck instead of repeating five cards", () => {
    let cards = Array.from({ length: 12 }, (_, i) =>
      flashcard({ id: `${i}`, priorityScore: 0, lastReviewedAt: i }),
    );
    const seen = new Set<string>();
    let previous: string | undefined;
    for (let time = 100; time < 112; time++) {
      const card = pickNextCard(cards, previous, first)!;
      seen.add(card.id);
      previous = card.id;
      cards = cards.map((c) =>
        c.id === card.id ? { ...c, lastReviewedAt: time } : c,
      );
    }
    expect(seen.size).toBe(12);
  });
});

describe("scoreGuess", () => {
  it("lowers the priority of known words and raises that of hard ones", () => {
    const card = flashcard({ priorityScore: 5, correctCount: 2 });
    expect(scoreGuess(card, true)).toEqual({
      priorityScore: 2,
      correctCount: 3,
      incorrectCount: 0,
    });
    expect(scoreGuess(card, false)).toEqual({
      priorityScore: 7,
      correctCount: 2,
      incorrectCount: 1,
    });
  });

  it("stays between 0 and 10", () => {
    expect(scoreGuess(flashcard({ priorityScore: 1 }), true).priorityScore).toBe(0);
    expect(scoreGuess(flashcard({ priorityScore: 9 }), false).priorityScore).toBe(10);
  });
});
