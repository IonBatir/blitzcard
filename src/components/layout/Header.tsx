import { BookOpen, LogOut, Play, PlusCircle } from "lucide-react";
import Link from "next/link";
import React from "react";

import { APP_TITLE } from "@/lib/constants";
import { NAV_ITEMS } from "@/lib/nav";

interface HeaderProps {
  userEmail: string | null;
  onSignOut: () => void;
  pathname: string;
}

const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Play: Play,
  PlusCircle: PlusCircle,
  BookOpen: BookOpen,
};

export default function Header({
  userEmail,
  onSignOut,
  pathname,
}: HeaderProps) {
  const navItemClass = (path: string) => {
    const base =
      "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ";
    const active =
      "bg-indigo-600 text-white shadow-sm border border-indigo-600";
    const inactive =
      "text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent";
    return pathname === path ? base + active : base + inactive;
  };

  const mobileNavItemClass = (path: string) => {
    const base =
      "flex items-center justify-center p-2.5 rounded-lg text-sm font-semibold transition-all duration-300 cursor-pointer ";
    const active = "bg-indigo-50 text-indigo-650 border border-indigo-100";
    const inactive =
      "text-slate-500 hover:text-slate-800 hover:bg-slate-50 border border-transparent";
    return pathname === path ? base + active : base + inactive;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            {APP_TITLE}
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-4">
          {NAV_ITEMS.map((item) => {
            const Icon = IconMap[item.iconName];
            return (
              <Link
                key={item.path}
                href={item.path}
                className={navItemClass(item.path)}
              >
                {Icon && <Icon className="h-4 w-4" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          {userEmail && (
            <span className="hidden sm:inline text-xs text-slate-500 font-medium">
              {userEmail}
            </span>
          )}
          <button
            onClick={onSignOut}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-red-650 hover:border-red-200 hover:bg-red-550 text-xs font-semibold transition-all duration-300 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      <div className="md:hidden border-t border-slate-200 bg-white flex justify-around py-2">
        {NAV_ITEMS.map((item) => {
          const Icon = IconMap[item.iconName];
          return (
            <Link
              key={item.path}
              href={item.path}
              className={mobileNavItemClass(item.path)}
            >
              {Icon && <Icon className="h-4 w-4" />}
              <span className="sr-only">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
}
