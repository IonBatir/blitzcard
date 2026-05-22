export enum Gender {
  Der = "der",
  Die = "die",
  Das = "das",
  None = "none",
}

export interface Flashcard {
  id: string;
  word: string;
  gender: Gender;
  translation: string;
  exampleSentence: string;
  imageUrl: string;
  priorityScore: number;
  correctCount: number;
  incorrectCount: number;
  lastReviewedAt: number;
  createdAt: number;
}
