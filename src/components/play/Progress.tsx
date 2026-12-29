"use client";

interface ProgressProps {
  sessionIndex: number;
  sessionGoal: number;
}

export default function Progress({ sessionIndex, sessionGoal }: ProgressProps) {
  const currentCard = ((sessionIndex - 1) % sessionGoal) + 1;
  const percentage = Math.min(
    100,
    Math.round((currentCard / sessionGoal) * 100),
  );

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex justify-between items-end mb-3">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Session Progress
          </span>
          <div className="text-xl font-extrabold text-slate-800">
            Card {currentCard} of {sessionGoal}
          </div>
        </div>
        <div className="text-indigo-600 font-black text-2xl tracking-tighter">
          {percentage}%
        </div>
      </div>
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          style={{
            width: `${percentage}%`,
          }}
          className="h-full bg-indigo-600 rounded-full transition-all duration-500 ease-out"
        ></div>
      </div>
    </div>
  );
}
