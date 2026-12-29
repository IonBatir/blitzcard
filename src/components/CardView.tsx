"use client";

import Image from "next/image";

import GenderBadge from "@/components/shared/GenderBadge";

import {
  getGenderBorderClass,
  getMaskedSentence,
  getWordHint,
} from "@/lib/utils";
import { Flashcard, Gender } from "@/types";

interface CardViewProps {
  card: Flashcard;
  isFlipped: boolean;
  onFlip?: () => void;
  showGenderHint?: boolean;
  showLetterCountHint?: boolean;
  showFirstLetterHint?: boolean;
}

export default function CardView({
  card,
  isFlipped,
  onFlip,
  showGenderHint = false,
  showLetterCountHint = false,
  showFirstLetterHint = false,
}: CardViewProps) {
  const borderClass = getGenderBorderClass(
    card.gender,
    showGenderHint,
    isFlipped,
  );
  const wordHint = getWordHint(
    card.word,
    showFirstLetterHint,
    showLetterCountHint,
  );

  return (
    <div onDoubleClick={onFlip} className="w-full max-w-xl perspective-1000">
      <div
        className={`relative w-full transition-transform duration-700 transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        <div
          inert={isFlipped}
          className={`relative w-full backface-hidden rounded-2xl border-2 bg-white p-6 flex flex-col justify-between shadow-md transition-colors duration-300 ${borderClass}`}
        >
          <div className="space-y-2">
            {card.imageUrl ? (
              <div className="relative w-full h-64 rounded-xl overflow-hidden bg-slate-50 border border-slate-100">
                <Image
                  src={card.imageUrl}
                  alt="Visual hint"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                  loading="eager"
                  priority
                  unoptimized
                />
              </div>
            ) : (
              <div className="w-full h-64 flex items-center justify-center text-slate-400 bg-slate-50 border border-slate-100 rounded-xl font-medium text-sm">
                No visual hint
              </div>
            )}
            <p className="text-center text-sm text-slate-500">
              Guess the word behind the image
            </p>
            <div className="text-center py-2">
              {showGenderHint && card.gender !== Gender.None && (
                <div className="flex justify-center mb-2">
                  <GenderBadge
                    gender={card.gender}
                    className="px-2.5 py-1 rounded-md text-[10px]"
                  />
                </div>
              )}
              <h2
                aria-label={wordHint ? `Hint: ${wordHint}` : undefined}
                className="text-3xl font-extrabold min-h-10 text-slate-900 font-mono"
              >
                {wordHint}
              </h2>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">
                Example Sentence
              </p>
              <p
                lang="de"
                className="text-base text-slate-800 italic line-clamp-3"
              >
                &ldquo;{getMaskedSentence(card.exampleSentence, card.word)}
                &rdquo;
              </p>
            </div>
          </div>

        </div>

        <div
          inert={!isFlipped}
          className={`absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-2xl border-2 bg-white p-6 flex flex-col justify-between shadow-md transition-colors duration-300 ${borderClass}`}
        >
          <div className="space-y-4">
            <div className="text-center py-2">
              {card.gender !== Gender.None && (
                <div className="flex justify-center mb-2">
                  <GenderBadge
                    gender={card.gender}
                    className="px-2.5 py-1 rounded-md text-[10px]"
                  />
                </div>
              )}
              <h2
                lang="de"
                className="text-4xl font-black tracking-tight text-slate-900"
              >
                {card.word}
              </h2>
            </div>

            <div className="space-y-1 text-center">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                Meaning
              </p>
              <p className="text-2xl font-extrabold text-indigo-600">
                {card.translation}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">
                Example Sentence
              </p>
              <p
                lang="de"
                className="text-base text-slate-800 italic line-clamp-3"
              >
                &ldquo;{card.exampleSentence}&rdquo;
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 grid grid-cols-3 text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            <div>
              <p>Priority</p>
              <p className="font-extrabold text-indigo-600 text-sm mt-1">
                {card.priorityScore}/10
              </p>
            </div>
            <div>
              <p>Correct</p>
              <p className="font-extrabold text-emerald-600 text-sm mt-1">
                {card.correctCount}
              </p>
            </div>
            <div>
              <p>Incorrect</p>
              <p className="font-extrabold text-red-500 text-sm mt-1">
                {card.incorrectCount}
              </p>
            </div>
          </div>
        </div>
      </div>

      {onFlip && (
        <button
          type="button"
          onClick={onFlip}
          className="block mx-auto mt-4 px-4 py-2 rounded-lg text-xs text-slate-500 font-bold uppercase tracking-widest hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-indigo-600 cursor-pointer"
        >
          Flip card
        </button>
      )}
    </div>
  );
}
