"use client";

import React from "react";
import { useGame } from "@/context/game-context";
import CreateView from "@/components/CreateView";

export default function CreatePage() {
  const { user, fetchCards } = useGame();

  return <CreateView user={user} onCardCreated={fetchCards} />;
}

