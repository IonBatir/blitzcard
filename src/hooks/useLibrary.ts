"use client";

import { User } from "firebase/auth";
import { useState } from "react";

import { deleteUserCard } from "@/lib/db";
import { Flashcard } from "@/types";

interface UseLibraryProps {
  user: User;
  cards: Flashcard[];
  onCardDeleted: () => void;
}

export default function useLibrary({
  user,
  cards,
  onCardDeleted,
}: UseLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const handleDelete = async (cardId: string) => {
    setDeletingId(cardId);
    try {
      await deleteUserCard(user.uid, cardId);
      onCardDeleted();
    } catch (err) {
      console.error(err);
    } finally {
      setDeletingId("");
    }
  };

  const filteredCards = cards.filter((card) => {
    const query = searchQuery.toLowerCase();
    return (
      card.word.toLowerCase().includes(query) ||
      card.translation.toLowerCase().includes(query)
    );
  });

  return {
    searchQuery,
    setSearchQuery,
    deletingId,
    handleDelete,
    filteredCards,
  };
}
