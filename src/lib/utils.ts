import { Gender } from "@/types";
import {
  BADGE_DAS,
  BADGE_DEFAULT,
  BADGE_DER,
  BADGE_DIE,
  BORDER_DAS,
  BORDER_DEFAULT,
  BORDER_DER,
  BORDER_DIE,
  PLACEHOLDER_CHAR,
  PRIORITY_HIGH,
  PRIORITY_HIGH_THRESHOLD,
  PRIORITY_LOW,
  PRIORITY_MEDIUM,
  PRIORITY_MEDIUM_THRESHOLD,
  SPACE_CHAR,
  WORD_MASK,
} from "./constants";

export const getGenderBadgeClass = (gender: Gender) => {
  switch (gender) {
    case Gender.Der:
      return BADGE_DER;
    case Gender.Die:
      return BADGE_DIE;
    case Gender.Das:
      return BADGE_DAS;
    default:
      return BADGE_DEFAULT;
  }
};

export const getPriorityBadgeClass = (score: number) => {
  if (score >= PRIORITY_HIGH_THRESHOLD) {
    return PRIORITY_HIGH;
  }
  if (score >= PRIORITY_MEDIUM_THRESHOLD) {
    return PRIORITY_MEDIUM;
  }
  return PRIORITY_LOW;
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
  if (!showGenderHint && !isFlipped) return BORDER_DEFAULT;

  switch (gender) {
    case Gender.Der:
      return BORDER_DER;
    case Gender.Die:
      return BORDER_DIE;
    case Gender.Das:
      return BORDER_DAS;
    default:
      return BORDER_DEFAULT;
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

