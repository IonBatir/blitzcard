import {
  MAX_SCORE,
  MIN_SCORE,
  SCORE_DECREASE,
  SCORE_INCREASE,
  TOP_SLICE_SIZE,
} from "./constants";
import { Flashcard } from "@/types";

/**
 * Picks at random from the cards that need practice most, but never the same
 * card twice in a row. Among equal priorities the least recently reviewed cards
 * come first, so that a fully learned deck still goes around.
 */
export function pickNextCard(
  cards: Flashcard[],
  previousId?: string,
  random: () => number = Math.random,
): Flashcard | null {
  const candidates =
    cards.length > 1 ? cards.filter((card) => card.id !== previousId) : cards;

  const top = [...candidates]
    .sort(
      (a, b) =>
        b.priorityScore - a.priorityScore ||
        a.lastReviewedAt - b.lastReviewedAt,
    )
    .slice(0, TOP_SLICE_SIZE);

  return top[Math.floor(random() * top.length)] ?? null;
}

/** The changes to save after a guess. Hard cards get a higher priority. */
export function scoreGuess(card: Flashcard, isCorrect: boolean) {
  return isCorrect
    ? {
        priorityScore: Math.max(MIN_SCORE, card.priorityScore - SCORE_DECREASE),
        correctCount: card.correctCount + 1,
        incorrectCount: card.incorrectCount,
      }
    : {
        priorityScore: Math.min(MAX_SCORE, card.priorityScore + SCORE_INCREASE),
        correctCount: card.correctCount,
        incorrectCount: card.incorrectCount + 1,
      };
}
