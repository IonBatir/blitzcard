"use client";

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  User,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";

import { COLLECTION_USERS, createUserProfile } from "@/lib/db";
import { auth, db, googleProvider } from "@/lib/firebase";

export enum AuthMode {
  Login = "LOGIN",
  Signup = "SIGNUP",
}

export default function useAuthGate() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<AuthMode>(AuthMode.Login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    setError("");
    setActionLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const userRef = doc(db, COLLECTION_USERS, result.user.uid);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        await createUserProfile(result.user.uid, result.user.email || "");
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to sign in with Google";
      setError(errorMessage);
    } finally {
      setActionLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (mode === AuthMode.Signup && password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setActionLoading(true);
    try {
      if (mode === AuthMode.Login) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const result = await createUserWithEmailAndPassword(
          auth,
          email,
          password,
        );
        await createUserProfile(result.user.uid, email);
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Authentication failed";
      setError(errorMessage);
    } finally {
      setActionLoading(false);
    }
  };

  return {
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
    setError,
    actionLoading,
    handleGoogleSignIn,
    handleEmailAuth,
  };
}
