"use client";

import { usePathname } from "next/navigation";
import React from "react";

import AuthGate from "@/components/AuthLayout";
import Header from "@/components/layout/Header";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

import { GameProvider, useGame } from "@/context/game-context";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGate>
      {(user) => (
        <GameProvider user={user}>
          <MainContent>{children}</MainContent>
        </GameProvider>
      )}
    </AuthGate>
  );
}

function MainContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, loading, handleSignOut } = useGame();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans relative overflow-hidden">
      {/* Visual Polish: Subtle Background Gradients */}
      <div className="fixed top-0 right-0 -z-10 w-1/3 h-1/2 bg-gradient-to-bl from-indigo-500/5 to-transparent blur-3xl opacity-50 pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 -z-10 w-1/4 h-1/2 bg-gradient-to-tr from-slate-500/5 to-transparent blur-3xl opacity-30 pointer-events-none"></div>

      <Header
        userEmail={user?.email || null}
        onSignOut={handleSignOut}
        pathname={pathname}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto py-10 px-4 sm:px-6 lg:px-8">
        {loading ? (
          <LoadingSpinner
            className="flex h-64 items-center justify-center"
            sizeClassName="h-10 w-10 border-4"
          />
        ) : (
          children
        )}
      </main>
    </div>
  );
}
