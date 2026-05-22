"use client";

import { User } from "firebase/auth";
import React from "react";

import AuthForm from "./auth/AuthForm";
import AuthHeader from "./auth/AuthHeader";
import GoogleSignInButton from "./auth/GoogleSignInButton";
import LoadingSpinner from "./shared/LoadingSpinner";

import { useAuthGate } from "@/hooks";
import { APP_TITLE, SUBTITLE_TEXT } from "@/lib/constants";
import { AuthMode } from "@/types";

interface AuthGateProps {
  children: (user: User) => React.ReactNode;
}

export default function AuthGate({ children }: AuthGateProps) {
  const {
    user,
    loading,
    mode,
    setMode,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    error,
    actionLoading,
    handleGoogleSignIn,
    handleEmailAuth,
  } = useAuthGate();

  if (loading) {
    return (
      <LoadingSpinner
        className="flex min-h-screen items-center justify-center bg-slate-50"
        sizeClassName="h-12 w-12 border-4"
      />
    );
  }

  if (user) {
    return children(user);
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-slate-50">
      <div className="w-full max-w-[420px] bg-white border border-slate-200 p-8 sm:p-10 rounded-2xl shadow-sm relative overflow-hidden transition-all duration-300 space-y-6">
        <AuthHeader logoText={APP_TITLE} subtitle={SUBTITLE_TEXT} />

        <AuthForm
          mode={mode}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          error={error}
          actionLoading={actionLoading}
          onSubmit={handleEmailAuth}
        />

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-3 text-slate-500 font-semibold tracking-wider">
              Or continue with
            </span>
          </div>
        </div>

        <GoogleSignInButton
          onClick={handleGoogleSignIn}
          disabled={actionLoading}
        />

        <div className="text-center mt-4">
          <button
            onClick={() =>
              setMode(
                mode === AuthMode.Login ? AuthMode.Signup : AuthMode.Login,
              )
            }
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 hover:underline bg-transparent border-none cursor-pointer transition-colors duration-300"
          >
            {mode === AuthMode.Login
              ? "Don't have an account? Sign Up"
              : "Already have an account? Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}
