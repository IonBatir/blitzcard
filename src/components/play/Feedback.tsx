"use client";

import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";

interface FeedbackProps {
  isCorrect: boolean;
  correctWord: string;
  guess: string;
  error?: string;
  onNextCard: () => void;
}

export default function Feedback({
  isCorrect,
  correctWord,
  guess,
  error,
  onNextCard,
}: FeedbackProps) {
  return (
    <div
      className={`p-8 rounded-2xl border bg-white shadow-sm ${
        isCorrect
          ? "border-emerald-200 bg-emerald-50"
          : "border-rose-200 bg-rose-50"
      } space-y-6 transition-all duration-500`}
    >
      <div role="status" className="flex items-center gap-4">
        {isCorrect ? (
          <>
            <CheckCircle2 className="h-10 w-10 text-emerald-600 shrink-0" />
            <div>
              <h3 className="text-2xl font-extrabold text-emerald-800 tracking-tight">
                Correct!
              </h3>
              <p className="text-sm font-medium text-emerald-600">Good job!</p>
            </div>
          </>
        ) : (
          <>
            <XCircle className="h-10 w-10 text-rose-600 shrink-0" />
            <div>
              <h3 className="text-2xl font-extrabold text-rose-800 tracking-tight">
                Incorrect
              </h3>
              <p className="text-sm font-medium text-rose-600">
                The correct word was: {correctWord}
              </p>
            </div>
          </>
        )}
      </div>

      <div className="bg-white/85 border border-slate-200 p-5 rounded-lg">
        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">
          Your Answer
        </p>
        <p className="text-lg font-semibold font-mono text-slate-800">
          {guess || "(No input)"}
        </p>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-rose-700">
          {error}
        </p>
      )}

      <button
        autoFocus
        onClick={onNextCard}
        className="w-full flex items-center justify-center gap-2 py-4 rounded-lg font-bold bg-indigo-600 text-white text-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors cursor-pointer"
      >
        Next Card
        <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  );
}
