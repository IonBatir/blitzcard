import { AlertCircle, Lock, LogIn, Mail } from "lucide-react";
import React from "react";

import { AuthMode } from "@/types";

interface AuthFormProps {
  mode: AuthMode;
  email: string;
  setEmail: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
  confirmPassword: string;
  setConfirmPassword: (val: string) => void;
  error: string;
  actionLoading: boolean;
  onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

export default function AuthForm({
  mode,
  email,
  setEmail,
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  error,
  actionLoading,
  onSubmit,
}: AuthFormProps) {
  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-600"
        >
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span className="font-medium">{error}</span>
        </div>
      )}

      <div className="space-y-3 rounded-md">
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            id="email-address"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="block w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-3.5 text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 sm:text-sm transition-all duration-300 hover:border-slate-400 focus:bg-white"
            placeholder="Email address"
            aria-label="Email address"
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={
              mode === AuthMode.Login ? "current-password" : "new-password"
            }
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="block w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-3.5 text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 sm:text-sm transition-all duration-300 hover:border-slate-400 focus:bg-white"
            placeholder="Password"
            aria-label="Password"
          />
        </div>

        {mode === AuthMode.Signup && (
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              id="confirm-password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="block w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-3.5 text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 sm:text-sm transition-all duration-300 hover:border-slate-400 focus:bg-white"
              placeholder="Confirm password"
              aria-label="Confirm password"
            />
          </div>
        )}
      </div>

      <div>
        <button
          type="submit"
          disabled={actionLoading}
          className="group relative flex w-full justify-center rounded-lg bg-indigo-600 py-3.5 px-4 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
        >
          <span className="absolute left-0 inset-y-0 flex items-center pl-3">
            <LogIn className="h-5 w-5 text-white/40 group-hover:text-white transition-colors" />
          </span>
          {actionLoading
            ? "Processing..."
            : mode === AuthMode.Login
              ? "Sign In"
              : "Sign Up"}
        </button>
      </div>
    </form>
  );
}
