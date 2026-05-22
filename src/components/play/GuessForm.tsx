"use client";

import React from "react";
import { CheckCircle2, Eye, HelpCircle } from "lucide-react";

interface GuessFormProps {
  guess: string;
  onGuessChange: (val: string) => void;
  onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
  genderDisabled: boolean;
  showGenderHint: boolean;
  showLetterCountHint: boolean;
  showFirstLetterHint: boolean;
  onShowGenderHint: () => void;
  onShowLetterCountHint: () => void;
  onShowFirstLetterHint: () => void;
}

export default function GuessForm({
  guess,
  onGuessChange,
  onSubmit,
  genderDisabled,
  showGenderHint,
  showLetterCountHint,
  showFirstLetterHint,
  onShowGenderHint,
  onShowLetterCountHint,
  onShowFirstLetterHint,
}: GuessFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
        What is the word?
      </h1>

      <div className="space-y-4">
        <div className="flex flex-col gap-3">
          <label htmlFor="guess-input" className="sr-only">
            Guess the word
          </label>
          <input
            id="guess-input"
            type="text"
            autoComplete="off"
            value={guess}
            onChange={(e) => onGuessChange(e.target.value)}
            placeholder="Enter your answer..."
            className="w-full h-14 px-6 rounded-lg bg-white border border-slate-200 text-lg text-slate-900 placeholder-slate-400 focus:border-indigo-650 focus:outline-none focus:ring-1 focus:ring-indigo-650 shadow-sm"
          />
          <button
            type="submit"
            className="w-full h-14 bg-indigo-600 text-white font-bold rounded-lg text-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="h-5 w-5" />
            Check
          </button>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-6">
        <span className="block text-xs font-bold uppercase tracking-widest text-slate-550 mb-4">
          Hints
        </span>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onShowGenderHint}
            disabled={showGenderHint || genderDisabled}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/30 disabled:opacity-40 disabled:hover:text-slate-700 disabled:hover:bg-white disabled:hover:border-slate-200 transition-colors cursor-pointer"
          >
            <Eye className="h-4.5 w-4.5" />
            Gender
          </button>
          <button
            type="button"
            onClick={onShowLetterCountHint}
            disabled={showLetterCountHint}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/30 disabled:opacity-40 disabled:hover:text-slate-700 disabled:hover:bg-white disabled:hover:border-slate-200 transition-colors cursor-pointer"
          >
            <HelpCircle className="h-4.5 w-4.5" />
            Letters
          </button>
          <button
            type="button"
            onClick={onShowFirstLetterHint}
            disabled={showFirstLetterHint}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/30 disabled:opacity-40 disabled:hover:text-slate-700 disabled:hover:bg-white disabled:hover:border-slate-200 transition-colors cursor-pointer"
          >
            <Eye className="h-4.5 w-4.5" />
            First Letter
          </button>
        </div>
      </div>
    </form>
  );
}
