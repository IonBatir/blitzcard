"use client";

interface LoadingSpinnerProps {
  className?: string;
  sizeClassName?: string;
}

export default function LoadingSpinner({
  className = "flex items-center justify-center",
  sizeClassName = "h-12 w-12 border-4",
}: LoadingSpinnerProps) {
  return (
    <div className={className}>
      <div
        className={`${sizeClassName} animate-spin rounded-full border-indigo-600 border-t-transparent`}
      ></div>
    </div>
  );
}
