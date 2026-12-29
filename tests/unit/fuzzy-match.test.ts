import { describe, expect, it } from "vitest";

import { getLevenshteinDistance, isFuzzyMatch } from "@/lib/fuzzyMatch";

describe("isFuzzyMatch", () => {
  it.each([
    ["hund", "Hund"],
    ["  Hund ", "Hund"],
    ["der Hund", "Hund"],
    ["Hund", "der Hund"],
  ])("ignores case, spaces and articles: %s", (guess, answer) => {
    expect(isFuzzyMatch(guess, answer)).toBe(true);
  });

  it.each([
    ["Aepfel", "Äpfel"],
    ["Fuss", "Fuß"],
    ["U\u0308bung", "Übung"], // ü typed as u plus a combining mark
  ])("accepts other spellings of umlauts and ß: %s", (guess, answer) => {
    expect(isFuzzyMatch(guess, answer)).toBe(true);
  });

  it("allows one typo in longer words only", () => {
    expect(isFuzzyMatch("Katzr", "Katze")).toBe(true);
    expect(isFuzzyMatch("Kstzr", "Katze")).toBe(false);
    expect(isFuzzyMatch("Hand", "Hund")).toBe(false);
  });

  it("does not accept any article when the word is one", () => {
    expect(isFuzzyMatch("ein", "ein")).toBe(true);
    expect(isFuzzyMatch("der", "ein")).toBe(false);
    expect(isFuzzyMatch("", "ein")).toBe(false);
  });

  it("does not accept an empty guess", () => {
    expect(isFuzzyMatch("", "Hund")).toBe(false);
  });
});

describe("getLevenshteinDistance", () => {
  it("counts insertions, deletions and replacements", () => {
    expect(getLevenshteinDistance("haus", "haus")).toBe(0);
    expect(getLevenshteinDistance("haus", "maus")).toBe(1);
    expect(getLevenshteinDistance("haus", "hause")).toBe(1);
    expect(getLevenshteinDistance("", "haus")).toBe(4);
  });
});
