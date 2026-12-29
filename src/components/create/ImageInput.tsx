import { Link as LinkIcon, Upload } from "lucide-react";
import React from "react";

import { ImageSourceType } from "@/types";

interface ImageInputProps {
  imgSourceType: ImageSourceType;
  setImgSourceType: (type: ImageSourceType) => void;
  imageUrl: string;
  setImageUrl: (url: string) => void;
  uploading: boolean;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function ImageInput({
  imgSourceType,
  setImgSourceType,
  imageUrl,
  setImageUrl,
  uploading,
  handleFileUpload,
}: ImageInputProps) {
  return (
    <div>
      <span className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
        Image Source (Image / GIF)
      </span>
      <div className="flex gap-4 mb-4">
        <button
          type="button"
          onClick={() => setImgSourceType(ImageSourceType.Upload)}
          className={`flex-1 py-3 rounded-lg border text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
            imgSourceType === ImageSourceType.Upload
              ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-bold"
              : "border-slate-200 bg-white text-slate-600 hover:text-slate-800 hover:bg-slate-50"
          }`}
        >
          <Upload className="h-4.5 w-4.5" />
          Upload File
        </button>
        <button
          type="button"
          onClick={() => setImgSourceType(ImageSourceType.Url)}
          className={`flex-1 py-3 rounded-lg border text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
            imgSourceType === ImageSourceType.Url
              ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-bold"
              : "border-slate-200 bg-white text-slate-600 hover:text-slate-800 hover:bg-slate-50"
          }`}
        >
          <LinkIcon className="h-4.5 w-4.5" />
          Paste URL
        </button>
      </div>

      {imgSourceType === ImageSourceType.Upload ? (
        <div className="relative border border-dashed border-slate-300 rounded-lg p-10 bg-slate-50/50 text-center hover:border-slate-400 transition-colors">
          <input
            id="image-file-upload"
            type="file"
            aria-label="Upload an image"
            accept="image/*"
            onChange={handleFileUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <Upload className="h-10 w-10 text-slate-400 mx-auto mb-2" />
          <p className="text-sm text-slate-600 font-medium">
            {uploading
              ? "Uploading..."
              : "Drag & drop image file here or click"}
          </p>
          {imageUrl && (
            <p className="text-sm text-emerald-600 font-bold mt-2 truncate max-w-xs mx-auto">
              File successfully uploaded!
            </p>
          )}
        </div>
      ) : (
        <div>
          <label htmlFor="image-url-input" className="sr-only">
            Image URL
          </label>
          <input
            id="image-url-input"
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://example.com/image.gif"
            className="w-full rounded-lg border border-slate-200 bg-white py-4 px-6 text-lg text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-600 placeholder-slate-400 shadow-sm"
          />
        </div>
      )}
    </div>
  );
}
