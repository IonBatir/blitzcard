import { getGenderBadgeClass } from "@/lib/utils";
import { Gender } from "@/types";

interface GenderBadgeProps {
  gender: Gender;
  className?: string;
}

export default function GenderBadge({
  gender,
  className = "",
}: GenderBadgeProps) {
  if (gender === Gender.None) return null;

  return (
    <span
      className={`inline-block font-semibold uppercase tracking-wider transition-all duration-300 ${getGenderBadgeClass(
        gender,
      )} ${className}`}
    >
      {gender}
    </span>
  );
}
