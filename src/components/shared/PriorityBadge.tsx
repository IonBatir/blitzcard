import { getPriorityBadgeClass, getPriorityLabel } from "@/lib/utils";

interface PriorityBadgeProps {
  score: number;
  className?: string;
}

export default function PriorityBadge({
  score,
  className = "",
}: PriorityBadgeProps) {
  return (
    <span
      className={`inline-block font-bold uppercase tracking-wider border transition-all duration-300 ${getPriorityBadgeClass(
        score,
      )} ${className}`}
    >
      {getPriorityLabel(score)}
    </span>
  );
}
