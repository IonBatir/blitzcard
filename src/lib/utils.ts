import { Gender } from "@/types";
import {
  BADGE_DAS,
  BADGE_DEFAULT,
  BADGE_DER,
  BADGE_DIE,
  PRIORITY_HIGH,
  PRIORITY_HIGH_THRESHOLD,
  PRIORITY_LOW,
  PRIORITY_MEDIUM,
  PRIORITY_MEDIUM_THRESHOLD,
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
