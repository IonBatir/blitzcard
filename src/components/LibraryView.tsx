"use client";

import { User } from "firebase/auth";

import EmptyState from "./library/EmptyState";
import LibraryCard from "./library/LibraryCard";
import LibraryHeader from "./library/LibraryHeader";

import { useLibrary } from "@/hooks";
import { Flashcard } from "@/types";

interface LibraryViewProps {
  user: User;
  cards: Flashcard[];
  onCardDeleted: () => void;
}

export default function LibraryView({
  user,
  cards,
  onCardDeleted,
}: LibraryViewProps) {
  const {
    searchQuery,
    setSearchQuery,
    deletingId,
    handleDelete,
    filteredCards,
  } = useLibrary({ user, cards, onCardDeleted });

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 py-2">
      <LibraryHeader
        totalCardsCount={cards.length}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
      />

      {filteredCards.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredCards.map((card, index) => (
            <LibraryCard
              key={card.id}
              card={card}
              index={index}
              isDeleting={deletingId === card.id}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
