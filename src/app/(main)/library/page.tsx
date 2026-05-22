"use client";

import LibraryView from "@/components/LibraryView";
import { useGame } from "@/context/game-context";

export default function LibraryPage() {
  const { user, cards, fetchCards } = useGame();

  return <LibraryView user={user} cards={cards} onCardDeleted={fetchCards} />;
}

