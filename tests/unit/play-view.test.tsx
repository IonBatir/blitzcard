import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { User } from "firebase/auth";
import { beforeEach, describe, expect, it, vi } from "vitest";

import PlayView from "@/components/PlayView";
import { updateUserCard } from "@/lib/db";
import { flashcard } from "./fixtures";

vi.mock("@/lib/db", () => ({ updateUserCard: vi.fn() }));
vi.mock("@/lib/firebase", () => ({}));

const user = { uid: "ana" } as User;

async function setup(cards = [flashcard({ priorityScore: 5 })]) {
  const onRefreshCards = vi.fn();
  render(<PlayView user={user} cards={cards} onRefreshCards={onRefreshCards} />);
  await screen.findByLabelText("Guess the word");
  return { onRefreshCards, keys: userEvent.setup() };
}

describe("PlayView", () => {
  beforeEach(() => {
    vi.mocked(updateUserCard).mockReset();
    vi.mocked(updateUserCard).mockResolvedValue();
  });

  it("asks for cards when the deck is empty", () => {
    render(<PlayView user={user} cards={[]} onRefreshCards={vi.fn()} />);
    expect(screen.getByText("No cards available")).toBeInTheDocument();
  });

  it("saves a correct answer and offers the next card", async () => {
    const { keys, onRefreshCards } = await setup();
    await keys.type(screen.getByLabelText("Guess the word"), "der hund{Enter}");

    expect(screen.getByText("Correct!")).toBeInTheDocument();
    expect(updateUserCard).toHaveBeenCalledWith("ana", "hund", {
      priorityScore: 2,
      correctCount: 1,
      incorrectCount: 0,
    });
    expect(onRefreshCards).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Next Card" })).toHaveFocus();
  });

  it("shows the word after a wrong answer", async () => {
    const { keys } = await setup();
    await keys.type(screen.getByLabelText("Guess the word"), "Katze{Enter}");
    expect(screen.getByText("The correct word was: Hund")).toBeInTheDocument();
  });

  it("says so when the answer could not be saved", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(updateUserCard).mockRejectedValue(new Error("offline"));
    const { keys, onRefreshCards } = await setup();
    await keys.type(screen.getByLabelText("Guess the word"), "Hund{Enter}");

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "could not be saved",
    );
    expect(onRefreshCards).not.toHaveBeenCalled();
  });

  it("starts the next card face up, without the answer in reach", async () => {
    const { keys } = await setup([
      flashcard({ id: "hund", word: "Hund" }),
      flashcard({ id: "fuss", word: "Fuß", exampleSentence: "Der Fuß." }),
    ]);
    await keys.type(screen.getByLabelText("Guess the word"), "falsch{Enter}");
    await keys.click(screen.getByRole("button", { name: "Next Card" }));

    expect(document.querySelector(".rotate-y-180.transform-style-3d")).toBeNull();
    expect(screen.getByLabelText("Guess the word")).toHaveValue("");
  });
});
