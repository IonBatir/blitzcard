import { Gender } from "@/types";
import {
  PLACEHOLDER_CHAR,
  PRIORITY_HIGH_THRESHOLD,
  PRIORITY_MEDIUM_THRESHOLD,
  WORD_MASK,
} from "./constants";

export const getGenderBadgeClass = (gender: Gender) => {
  switch (gender) {
    case Gender.Der:
      return "badge-gender-der";
    case Gender.Die:
      return "badge-gender-die";
    case Gender.Das:
      return "badge-gender-das";
    default:
      return "badge-gender-none";
  }
};

export const getPriorityBadgeClass = (score: number) => {
  if (score >= PRIORITY_HIGH_THRESHOLD) {
    return "badge-priority-high";
  }
  if (score >= PRIORITY_MEDIUM_THRESHOLD) {
    return "badge-priority-medium";
  }
  return "badge-priority-low";
};

export const getPriorityLabel = (score: number) => {
  if (score >= PRIORITY_HIGH_THRESHOLD) {
    return "Hard";
  }
  if (score >= PRIORITY_MEDIUM_THRESHOLD) {
    return "Medium";
  }
  return "Easy";
};

export const getGenderBorderClass = (
  gender: Gender,
  showGenderHint: boolean,
  isFlipped: boolean,
) => {
  if (!showGenderHint && !isFlipped) return "border-gender-none";

  switch (gender) {
    case Gender.Der:
      return "border-gender-der";
    case Gender.Die:
      return "border-gender-die";
    case Gender.Das:
      return "border-gender-das";
    default:
      return "border-gender-none";
  }
};

export const getMaskedSentence = (exampleSentence: string, word: string) => {
  const escapedWord = word.trim().replace(/[\\^$*+?.()|[\]{}/]/g, "\\$&");
  if (!escapedWord) return exampleSentence;

  // \b only knows English letters, so it would miss "Fuß" and "Äpfel"
  const wordPattern = new RegExp(
    `(?<![\\p{L}\\p{N}])${escapedWord}(?![\\p{L}\\p{N}])`,
    "giu",
  );
  return exampleSentence.replace(wordPattern, WORD_MASK);
};

/** One "_" per letter, for example "H _ _ _". Words in a phrase stay apart. */
export const getWordHint = (
  word: string,
  showFirstLetterHint: boolean,
  showLetterCountHint: boolean,
) => {
  if (!showFirstLetterHint && !showLetterCountHint) return "";

  return [...word]
    .map((char, index) => {
      if (/\s/.test(char)) return "\u00a0";
      return index === 0 && showFirstLetterHint ? char : PLACEHOLDER_CHAR;
    })
    .join(" ");
};
