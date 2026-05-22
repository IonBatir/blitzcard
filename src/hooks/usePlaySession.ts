"use client";

import { User } from "firebase/auth";
import React, { useEffect, useState } from "react";

import { updateUserCard } from "@/lib/db";
import { isFuzzyMatch } from "@/lib/fuzzyMatch";
import { Flashcard } from "@/types";

const SCORE_DECREASE = 3;
const SCORE_INCREASE = 2;
const MAX_SCORE = 10;
const MIN_SCORE = 0;
const TOP_SLICE_SIZE = 5;
const SESSION_GOAL = 20;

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

  const [sessionIndex, setSessionIndex] = useState(0);

  const selectNextCard = React.useCallback(() => {
    if (cards.length === 0) {
      setActiveCard(null);
      return;
    }

    const sorted = [...cards].sort((a, b) => b.priorityScore - a.priorityScore);
    const sliceLimit = Math.min(TOP_SLICE_SIZE, sorted.length);
    const randomIndex = Math.floor(Math.random() * sliceLimit);
    const selectedCard = sorted[randomIndex];

    setActiveCard(selectedCard);
    setGuess("");
    setIsFlipped(false);
    setHasGuessed(false);
    setIsCorrect(null);
    setShowGenderHint(false);
    setShowLetterCountHint(false);
    setShowFirstLetterHint(false);
    setSessionIndex((prev) => prev + 1);
  }, [cards]);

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

    let newScore = activeCard.priorityScore;
    let correctCount = activeCard.correctCount;
    let incorrectCount = activeCard.incorrectCount;

    if (correct) {
      newScore = Math.max(MIN_SCORE, activeCard.priorityScore - SCORE_DECREASE);
      correctCount += 1;
    } else {
      newScore = Math.min(MAX_SCORE, activeCard.priorityScore + SCORE_INCREASE);
      incorrectCount += 1;
      setIsFlipped(true);
    }

    await updateUserCard(user.uid, activeCard.id, {
      priorityScore: newScore,
      correctCount,
      incorrectCount,
    });

    onRefreshCards();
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
