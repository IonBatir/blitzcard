"use client";

import { User } from "firebase/auth";

import CreateForm from "./create/CreateForm";
import CreatePreview from "./create/CreatePreview";

import { useCreateCard } from "@/hooks";
import { DEFAULT_PRIORITY, INITIAL_COUNT } from "@/lib/constants";
import { Flashcard } from "@/types";

interface CreateViewProps {
  user: User;
  onCardCreated: () => void;
}

export default function CreateView({ user, onCardCreated }: CreateViewProps) {
  const {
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
  } = useCreateCard({ user, onCardCreated });

  const previewCard: Flashcard = {
    id: "preview-id",
    word: word || "Word",
    gender,
    translation: translation || "translation",
    exampleSentence: exampleSentence || "Here is the example sentence.",
    imageUrl:
      imageUrl ||
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80",
    priorityScore: DEFAULT_PRIORITY,
    correctCount: INITIAL_COUNT,
    incorrectCount: INITIAL_COUNT,
    lastReviewedAt: 0,
    createdAt: 0,
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-7xl mx-auto px-4 py-6">
      <CreateForm
        word={word}
        setWord={setWord}
        gender={gender}
        setGender={setGender}
        translation={translation}
        setTranslation={setTranslation}
        exampleSentence={exampleSentence}
        setExampleSentence={setExampleSentence}
        imgSourceType={imgSourceType}
        setImgSourceType={setImgSourceType}
        imageUrl={imageUrl}
        setImageUrl={setImageUrl}
        uploading={uploading}
        error={error}
        success={success}
        handleFileUpload={handleFileUpload}
        handleSubmit={handleSubmit}
      />
      <CreatePreview
        previewCard={previewCard}
        previewFlipped={previewFlipped}
        onFlip={() => setPreviewFlipped(!previewFlipped)}
      />
    </div>
  );
}
