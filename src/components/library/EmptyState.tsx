import { ShieldAlert } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
      <ShieldAlert className="h-16 w-16 text-slate-300 mx-auto mb-4" />
      <p className="text-lg font-medium text-slate-500">
        No cards found in your library.
      </p>
    </div>
  );
}
