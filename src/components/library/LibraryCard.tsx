import { Trash2 } from "lucide-react";
import Image from "next/image";

import {
  getGenderBadgeClass,
  getPriorityBadgeClass,
  getPriorityLabel,
} from "@/lib/utils";
import { Flashcard } from "@/types";

interface LibraryCardProps {
  card: Flashcard;
  index: number;
  isDeleting: boolean;
  onDelete: (cardId: string) => void;
}

export default function LibraryCard({
  card,
  index,
  isDeleting,
  onDelete,
}: LibraryCardProps) {
  const genderClass = getGenderBadgeClass(card.gender);
  const priorityClass = getPriorityBadgeClass(card.priorityScore);
  const priorityLabel = getPriorityLabel(card.priorityScore);

  return (
    <div className="group relative rounded-xl overflow-hidden bg-white border border-slate-200 hover:border-indigo-200 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
      <div className="relative w-full h-44 bg-slate-50 overflow-hidden border-b border-slate-100">
        {card.imageUrl ? (
          <Image
            src={card.imageUrl}
            alt={card.word}
            fill
            sizes="(max-width: 768px) 100vw, 384px"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            unoptimized
            loading={index < 4 ? "eager" : "lazy"}
            fetchPriority={index < 2 ? "high" : undefined}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-450 bg-slate-50">
            No image
          </div>
        )}

        {card.gender !== "none" && (
          <div
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${genderClass}`}
          >
            {card.gender}
          </div>
        )}

        <div
          className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${priorityClass}`}
        >
          {priorityLabel}
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
            {card.gender !== "none" ? (
              <>
                <span className="text-slate-400 font-normal text-base mr-1.5">
                  {card.gender}
                </span>
                {card.word}
              </>
            ) : (
              card.word
            )}
          </h3>
          <p className="text-base text-indigo-650 font-bold">
            {card.translation}
          </p>
          <p className="text-sm text-slate-650 italic line-clamp-2 mt-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100 font-serif">
            &ldquo;{card.exampleSentence}&rdquo;
          </p>
        </div>

        <div className="border-t border-slate-100 pt-4 flex items-center justify-between text-xs text-slate-400 font-bold uppercase tracking-wider">
          <div className="flex gap-4">
            <span>
              Correct:{" "}
              <strong className="text-emerald-600 font-extrabold">
                {card.correctCount}
              </strong>
            </span>
            <span>
              Incorrect:{" "}
              <strong className="text-rose-550 font-extrabold">
                {card.incorrectCount}
              </strong>
            </span>
          </div>

          <button
            onClick={() => onDelete(card.id)}
            disabled={isDeleting}
            className="text-slate-405 hover:text-rose-600 hover:bg-rose-50 p-2 rounded-lg transition-colors disabled:opacity-40 cursor-pointer"
          >
            <Trash2 className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
