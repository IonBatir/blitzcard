import { describe, expect, it } from "vitest";

import { getMaskedSentence, getWordHint } from "@/lib/utils";

describe("getMaskedSentence", () => {
  it.each([
    ["Der Hund bellt.", "Hund", "Der _____ bellt."],
    ["Mein Fuß tut weh.", "Fuß", "Mein _____ tut weh."],
    ["Äpfel sind rot.", "Äpfel", "_____ sind rot."],
    ["Hund, Hund und HUND!", "Hund", "_____, _____ und _____!"],
    ["Wir gehen nach Hause.", "nach Hause", "Wir gehen _____."],
  ])("hides the answer: %s", (sentence, word, masked) => {
    expect(getMaskedSentence(sentence, word)).toBe(masked);
  });

  it("leaves longer words that contain the answer", () => {
    expect(getMaskedSentence("Die Hundehütte ist neu.", "Hund")).toBe(
      "Die Hundehütte ist neu.",
    );
    expect(getMaskedSentence("Er übt das Üben.", "üb")).toBe("Er übt das Üben.");
  });

  it("copes with punctuation in the word", () => {
    expect(getMaskedSentence("Wie geht's (gut)?", "(gut)")).toBe(
      "Wie geht's _____?",
    );
  });
});

describe("getWordHint", () => {
  it("shows nothing until a hint is used", () => {
    expect(getWordHint("Hund", false, false)).toBe("");
  });

  it("shows one mark per letter, so that they can be counted", () => {
    expect(getWordHint("Hund", false, true)).toBe("_ _ _ _");
  });

  it("shows the first letter with the rest hidden", () => {
    expect(getWordHint("Äpfel", true, false)).toBe("Ä _ _ _ _");
  });

  it("keeps the words of a phrase apart", () => {
    expect(getWordHint("zu Fuß", false, true)).toBe("_ _ \u00a0 _ _ _");
  });
});
