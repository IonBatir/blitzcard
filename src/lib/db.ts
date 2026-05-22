import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import { Flashcard } from "@/types";
import { db } from "./firebase";

export const COLLECTION_USERS = "users";
export const COLLECTION_CARDS = "cards";

export async function createUserProfile(
  userId: string,
  email: string,
): Promise<void> {
  const userRef = doc(db, COLLECTION_USERS, userId);
  await setDoc(
    userRef,
    {
      email,
      createdAt: serverTimestamp(),
    },
    { merge: true },
  );
}

export async function getUserCards(userId: string): Promise<Flashcard[]> {
  const cardsRef = collection(db, COLLECTION_USERS, userId, COLLECTION_CARDS);
  const snapshot = await getDocs(cardsRef);

  const cards: Flashcard[] = [];
  snapshot.forEach((doc) => {
    const data = doc.data() as Omit<Flashcard, "id">;
    cards.push({
      id: doc.id,
      ...data,
    });
  });

  return cards;
}

export async function addUserCard(
  userId: string,
  cardData: Omit<Flashcard, "id" | "createdAt" | "lastReviewedAt">,
): Promise<string> {
  const cardsRef = collection(db, COLLECTION_USERS, userId, COLLECTION_CARDS);
  const docRef = await addDoc(cardsRef, {
    ...cardData,
    createdAt: Date.now(),
    lastReviewedAt: Date.now(),
  });
  return docRef.id;
}

export async function updateUserCard(
  userId: string,
  cardId: string,
  updates: Partial<Flashcard>,
): Promise<void> {
  const cardRef = doc(db, COLLECTION_USERS, userId, COLLECTION_CARDS, cardId);
  await updateDoc(cardRef, {
    ...updates,
    lastReviewedAt: Date.now(),
  });
}

export async function deleteUserCard(
  userId: string,
  cardId: string,
): Promise<void> {
  const cardRef = doc(db, COLLECTION_USERS, userId, COLLECTION_CARDS, cardId);
  await deleteDoc(cardRef);
}
