"use client";

import { HelpCircle } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="text-center py-12 bg-white rounded-2xl max-w-lg mx-auto p-8 border border-slate-200 shadow-sm">
      <HelpCircle className="h-16 w-16 text-indigo-600 mx-auto mb-4" />
      <h3 className="text-2xl font-bold text-slate-900 mb-2">
        No cards available
      </h3>
      <p className="text-slate-600 mb-6">
        Your deck is empty. Go to Create mode to add your first cards.
      </p>
    </div>
  );
}
