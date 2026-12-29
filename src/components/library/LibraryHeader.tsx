import { BookOpen, Search } from "lucide-react";

interface LibraryHeaderProps {
  totalCardsCount: number;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
}

export default function LibraryHeader({
  totalCardsCount,
  searchQuery,
  onSearchQueryChange,
}: LibraryHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="flex items-center gap-3">
        <BookOpen className="h-7 w-7 text-indigo-600" />
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          My Library ({totalCardsCount})
        </h2>
      </div>

      <div className="relative max-w-lg w-full">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          id="library-search"
          type="search"
          aria-label="Search words or translations"
          value={searchQuery}
          onChange={(e) => onSearchQueryChange(e.target.value)}
          placeholder="Search words or translations..."
          className="w-full rounded-lg border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-base text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 shadow-sm"
        />
      </div>
    </div>
  );
}
