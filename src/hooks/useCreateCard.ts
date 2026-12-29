"use client";

import { User } from "firebase/auth";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import React, { useState } from "react";

import {
  DEFAULT_PRIORITY,
  INITIAL_COUNT,
  MAX_IMAGE_SIZE_MB,
} from "@/lib/constants";
import { addUserCard } from "@/lib/db";
import { storage } from "@/lib/firebase";
import { Gender, ImageSourceType } from "@/types";

interface UseCreateCardProps {
  user: User;
  onCardCreated: () => void;
}

export default function useCreateCard({
  user,
  onCardCreated,
}: UseCreateCardProps) {
  const [word, setWord] = useState("");
  const [gender, setGender] = useState<Gender>(Gender.None);
  const [translation, setTranslation] = useState("");
  const [exampleSentence, setExampleSentence] = useState("");
  const [imgSourceType, setImgSourceType] = useState<ImageSourceType>(
    ImageSourceType.Upload,
  );
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [previewFlipped, setPreviewFlipped] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image.");
      return;
    }
    if (file.size >= MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      setError(`Please choose an image smaller than ${MAX_IMAGE_SIZE_MB} MB.`);
      return;
    }

    setUploading(true);
    try {
      const uniqueFileName = `${Date.now()}_${file.name}`;
      const fileRef = ref(
        storage,
        `users/${user.uid}/images/${uniqueFileName}`,
      );
      await uploadBytes(fileRef, file);
      const url = await getDownloadURL(fileRef);
      setImageUrl(url);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to upload image.";
      setError(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const text = {
      word: word.trim(),
      translation: translation.trim(),
      exampleSentence: exampleSentence.trim(),
    };
    if (!text.word || !text.translation || !text.exampleSentence) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      await addUserCard(user.uid, {
        ...text,
        gender,
        imageUrl,
        priorityScore: DEFAULT_PRIORITY,
        correctCount: INITIAL_COUNT,
        incorrectCount: INITIAL_COUNT,
      });

      setWord("");
      setGender(Gender.None);
      setTranslation("");
      setExampleSentence("");
      setImageUrl("");
      setSuccess(true);
      setPreviewFlipped(false);
      onCardCreated();
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to create card.";
      setError(errorMessage);
    }
  };

  return {
    word,
    setWord,
    gender,
    setGender,
    translation,
    setTranslation,
    exampleSentence,
    setExampleSentence,
    imgSourceType,
    setImgSourceType,
    imageUrl,
    setImageUrl,
    uploading,
    error,
    success,
    previewFlipped,
    setPreviewFlipped,
    handleFileUpload,
    handleSubmit,
  };
}
