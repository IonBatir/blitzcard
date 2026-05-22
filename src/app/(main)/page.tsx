"use client";

import PlayView from "@/components/PlayView";
import { useGame } from "@/context/game-context";

export default function PlayPage() {
  const { user, cards, fetchCards } = useGame();

  return <PlayView user={user} cards={cards} onRefreshCards={fetchCards} />;
}

