"use client";

import { User } from "firebase/auth";
import React, { useEffect, useState } from "react";

import { SESSION_GOAL } from "@/lib/constants";
import { updateUserCard } from "@/lib/db";
import { isFuzzyMatch } from "@/lib/fuzzyMatch";
import { pickNextCard, scoreGuess } from "@/lib/session";
import { Flashcard } from "@/types";

interface UsePlaySessionProps {
  user: User;
  cards: Flashcard[];
  onRefreshCards: () => void;
}

export default function usePlaySession({
  user,
  cards,
  onRefreshCards,
}: UsePlaySessionProps) {
  const [activeCard, setActiveCard] = useState<Flashcard | null>(null);
  const [guess, setGuess] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasGuessed, setHasGuessed] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const [showGenderHint, setShowGenderHint] = useState(false);
  const [showLetterCountHint, setShowLetterCountHint] = useState(false);
  const [showFirstLetterHint, setShowFirstLetterHint] = useState(false);

  const [saveError, setSaveError] = useState("");
  const [sessionIndex, setSessionIndex] = useState(0);

  const selectNextCard = React.useCallback(() => {
    const nextCard = pickNextCard(cards, activeCard?.id);
    setActiveCard(nextCard);
    if (!nextCard) return;

    setGuess("");
    setIsFlipped(false);
    setHasGuessed(false);
    setIsCorrect(null);
    setSaveError("");
    setShowGenderHint(false);
    setShowLetterCountHint(false);
    setShowFirstLetterHint(false);
    setSessionIndex((prev) => prev + 1);
  }, [cards, activeCard]);

  useEffect(() => {
    if (!activeCard && cards.length > 0) {
      const timer = setTimeout(() => {
        selectNextCard();
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [cards, activeCard, selectNextCard]);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activeCard || hasGuessed) return;

    const correct = isFuzzyMatch(guess, activeCard.word);
    setIsCorrect(correct);
    setHasGuessed(true);

    if (!correct) setIsFlipped(true);

    try {
      await updateUserCard(
        user.uid,
        activeCard.id,
        scoreGuess(activeCard, correct),
      );
      onRefreshCards();
    } catch (err) {
      console.error(err);
      setSaveError("Your answer could not be saved. Check your connection.");
    }
  };

  const handleFlip = () => {
    if (!hasGuessed) {
      setIsFlipped(!isFlipped);
    }
  };

  return {
    activeCard,
    guess,
    setGuess,
    isFlipped,
    hasGuessed,
    isCorrect,
    saveError,
    showGenderHint,
    showLetterCountHint,
    showFirstLetterHint,
    sessionIndex,
    sessionGoal: SESSION_GOAL,
    selectNextCard,
    handleSubmit,
    handleFlip,
    onShowGenderHint: () => setShowGenderHint(true),
    onShowLetterCountHint: () => setShowLetterCountHint(true),
    onShowFirstLetterHint: () => setShowFirstLetterHint(true),
  };
}
