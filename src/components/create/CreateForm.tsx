import { AlertCircle, ChevronDown, PlusCircle } from "lucide-react";
import React from "react";

import { Gender, ImageSourceType } from "@/types";
import ImageInput from "./ImageInput";

interface CreateFormProps {
  word: string;
  setWord: (word: string) => void;
  gender: Gender;
  setGender: (gender: Gender) => void;
  translation: string;
  setTranslation: (translation: string) => void;
  exampleSentence: string;
  setExampleSentence: (sentence: string) => void;
  imgSourceType: ImageSourceType;
  setImgSourceType: (type: ImageSourceType) => void;
  imageUrl: string;
  setImageUrl: (url: string) => void;
  uploading: boolean;
  error: string;
  success: boolean;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

export default function CreateForm({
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
  handleFileUpload,
  handleSubmit,
}: CreateFormProps) {
  return (
    <div className="lg:col-span-7 bg-white p-10 rounded-2xl border border-slate-200 space-y-8 shadow-sm">
      <div className="flex items-center gap-3">
        <PlusCircle className="h-8 w-8 text-indigo-600" />
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Create New Card
        </h2>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg bg-rose-50 border border-rose-200 p-4 text-sm text-rose-700"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-700"
        >
          <PlusCircle className="h-5 w-5 shrink-0 text-emerald-600" />
          <span>Card successfully added!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="german-word"
              className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-3"
            >
              German Word / Phrase *
            </label>
            <input
              id="german-word"
              type="text"
              required
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="e.g. Hund"
              className="w-full rounded-lg border border-slate-200 bg-white py-4 px-6 text-lg text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 placeholder-slate-400 shadow-sm"
            />
          </div>

          <div>
            <label
              htmlFor="german-gender"
              className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-3"
            >
              Gender / Type
            </label>
            <div className="relative">
              <select
                id="german-gender"
                value={gender}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setGender(e.target.value as Gender)
                }
                className="w-full rounded-lg border border-slate-200 bg-white py-4 pl-6 pr-12 text-lg text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 shadow-sm appearance-none cursor-pointer"
              >
                <option value={Gender.None} className="text-slate-900">
                  None (Verb/Phrase)
                </option>
                <option value={Gender.Der} className="text-slate-900">
                  der (Masculine)
                </option>
                <option value={Gender.Die} className="text-slate-900">
                  die (Feminine)
                </option>
                <option value={Gender.Das} className="text-slate-900">
                  das (Neuter)
                </option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                <ChevronDown className="h-5 w-5 text-slate-500" />
              </div>
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="english-translation"
            className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-3"
          >
            English Translation *
          </label>
          <input
            id="english-translation"
            type="text"
            required
            value={translation}
            onChange={(e) => setTranslation(e.target.value)}
            placeholder="e.g. dog"
            className="w-full rounded-lg border border-slate-200 bg-white py-4 px-6 text-lg text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 placeholder-slate-400 shadow-sm"
          />
        </div>

        <div>
          <label
            htmlFor="example-sentence"
            className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-3"
          >
            Example Sentence in German *
          </label>
          <textarea
            id="example-sentence"
            rows={2}
            required
            value={exampleSentence}
            onChange={(e) => setExampleSentence(e.target.value)}
            placeholder="e.g. Der Hund bellt im Garten."
            className="w-full rounded-lg border border-slate-200 bg-white py-4 px-6 text-lg text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 resize-none placeholder-slate-400 shadow-sm"
          />
        </div>

        <ImageInput
          imgSourceType={imgSourceType}
          setImgSourceType={setImgSourceType}
          imageUrl={imageUrl}
          setImageUrl={setImageUrl}
          uploading={uploading}
          handleFileUpload={handleFileUpload}
        />

        <button
          type="submit"
          disabled={uploading}
          className="w-full h-14 bg-indigo-600 text-white font-bold rounded-lg text-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <PlusCircle className="h-5.5 w-5.5" />
          Add Card
        </button>
      </form>
    </div>
  );
}
