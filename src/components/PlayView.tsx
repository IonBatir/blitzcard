"use client";

import { User } from "firebase/auth";

import CardView from "./CardView";
import EmptyState from "./play/EmptyState";
import Feedback from "./play/Feedback";
import GuessForm from "./play/GuessForm";
import LoadingView from "./play/LoadingView";
import Progress from "./play/Progress";

import { usePlaySession } from "@/hooks";
import { Flashcard, Gender } from "@/types";

interface PlayViewProps {
  user: User;
  cards: Flashcard[];
  onRefreshCards: () => void;
}

export default function PlayView({
  user,
  cards,
  onRefreshCards,
}: PlayViewProps) {
  const {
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
    sessionGoal,
    selectNextCard,
    handleSubmit,
    handleFlip,
    onShowGenderHint,
    onShowLetterCountHint,
    onShowFirstLetterHint,
  } = usePlaySession({ user, cards, onRefreshCards });

  if (cards.length === 0) {
    return <EmptyState />;
  }

  if (!activeCard) {
    return <LoadingView />;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-7xl mx-auto px-4 py-6">
      <div className="w-full flex justify-center">
        <CardView
          card={activeCard}
          isFlipped={isFlipped}
          onFlip={handleFlip}
          showGenderHint={showGenderHint}
          showLetterCountHint={showLetterCountHint}
          showFirstLetterHint={showFirstLetterHint}
        />
      </div>

      <div className="lg:sticky lg:top-32 flex flex-col gap-10 w-full max-w-xl mx-auto">
        {!hasGuessed ? (
          <GuessForm
            guess={guess}
            onGuessChange={setGuess}
            onSubmit={handleSubmit}
            genderDisabled={activeCard.gender === Gender.None}
            showGenderHint={showGenderHint}
            showLetterCountHint={showLetterCountHint}
            showFirstLetterHint={showFirstLetterHint}
            onShowGenderHint={onShowGenderHint}
            onShowLetterCountHint={onShowLetterCountHint}
            onShowFirstLetterHint={onShowFirstLetterHint}
          />
        ) : (
          <Feedback
            isCorrect={!!isCorrect}
            correctWord={activeCard.word}
            guess={guess}
            onNextCard={selectNextCard}
          />
        )}

        <Progress sessionIndex={sessionIndex} sessionGoal={sessionGoal} />
      </div>
    </div>
  );
}
