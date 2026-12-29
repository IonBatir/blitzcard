import { Flashcard, Gender } from "@/types";

export function flashcard(overrides: Partial<Flashcard> = {}): Flashcard {
  return {
    id: "hund",
    word: "Hund",
    gender: Gender.Der,
    translation: "dog",
    exampleSentence: "Der Hund bellt.",
    imageUrl: "",
    priorityScore: 10,
    correctCount: 0,
    incorrectCount: 0,
    lastReviewedAt: 0,
    createdAt: 0,
    ...overrides,
  };
}
