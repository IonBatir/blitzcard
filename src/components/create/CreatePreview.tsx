import { Flashcard } from "@/types";
import CardView from "../CardView";

interface CreatePreviewProps {
  previewCard: Flashcard;
  previewFlipped: boolean;
  onFlip: () => void;
}

export default function CreatePreview({
  previewCard,
  previewFlipped,
  onFlip,
}: CreatePreviewProps) {
  return (
    <div className="lg:col-span-5 space-y-6 flex flex-col items-center">
      <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 text-center lg:text-left w-full max-w-xl">
        Live Preview (Click to Flip)
      </h3>
      <CardView card={previewCard} isFlipped={previewFlipped} onFlip={onFlip} />
    </div>
  );
}
