"use client";

import { User, signOut } from "firebase/auth";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { getUserCards } from "@/lib/db";
import { auth } from "@/lib/firebase";
import { Flashcard } from "@/types";

interface GameContextType {
  user: User;
  cards: Flashcard[];
  loading: boolean;
  fetchCards: () => Promise<void>;
  handleSignOut: () => Promise<void>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within GameProvider");
  }
  return context;
}

interface GameProviderProps {
  user: User;
  children: React.ReactNode;
}

export function GameProvider({ user, children }: GameProviderProps) {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCards = useCallback(async () => {
    try {
      const fetchedCards = await getUserCards(user.uid);
      setCards(fetchedCards);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user.uid]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCards();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchCards]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <GameContext.Provider
      value={{ user, cards, loading, fetchCards, handleSignOut }}
    >
      {children}
    </GameContext.Provider>
  );
}
