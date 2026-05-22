import { Gender } from "@/types";
import {
  PLACEHOLDER_CHAR,
  PRIORITY_HIGH_THRESHOLD,
  PRIORITY_MEDIUM_THRESHOLD,
  SPACE_CHAR,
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
  const escapedWord = word.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
  const wordPattern = new RegExp(`\\b${escapedWord}\\b`, "gi");
  return exampleSentence.replace(wordPattern, WORD_MASK);
};

export const getWordHint = (
  word: string,
  showFirstLetterHint: boolean,
  showLetterCountHint: boolean,
) => {
  if (showFirstLetterHint) {
    const firstLetter = word.charAt(0);
    const remainingLength = word.length - 1;
    const dashes = PLACEHOLDER_CHAR.repeat(remainingLength)
      .split(SPACE_CHAR)
      .join(SPACE_CHAR);
    return `${firstLetter} ${dashes}`;
  }

  if (showLetterCountHint) {
    return PLACEHOLDER_CHAR.repeat(word.length)
      .split(SPACE_CHAR)
      .join(SPACE_CHAR);
  }

  return "";
};
