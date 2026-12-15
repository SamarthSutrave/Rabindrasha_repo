"use client";

import React, { useState } from "react";
import { Upload, Trash2, Eye, EyeOff, ArrowUp, ArrowDown, Play } from "lucide-react";
import { MediaPhoto, MediaVideo } from "@/lib/cmsTypes";
import { getYouTubeThumbnail } from "@/lib/youtube";

interface CardShellProps {
  idLabel: string;
  published: boolean;
  onTogglePublish: () => void;
  onDelete: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  children: React.ReactNode;
}

export const AdminItemCard: React.FC<CardShellProps> = ({
  idLabel,
  published,
  onTogglePublish,
  onDelete,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
  children,
}) => (
  <div className="p-5 sm:p-6 rounded-2xl bg-deepblue border border-white/10 space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs font-mono text-techteal truncate max-w-md">
        {idLabel}
      </span>
      <div className="flex items-center gap-1.5">
        {onMoveUp && (
          <button
            type="button"
            disabled={!canMoveUp}
            onClick={onMoveUp}
            title="Move Up"
            className="p-1.5 rounded-lg bg-white/5 text-secondarygrey hover:text-white disabled:opacity-30"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        )}
        {onMoveDown && (
          <button
            type="button"
            disabled={!canMoveDown}
            onClick={onMoveDown}
            title="Move Down"
            className="p-1.5 rounded-lg bg-white/5 text-secondarygrey hover:text-white disabled:opacity-30"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={onTogglePublish}
          className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold border ${
            published
              ? "bg-techteal/15 border-techteal text-techteal"
              : "bg-white/5 border-white/15 text-secondarygrey"
          }`}
        >
          {published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          {published ? "Published" : "Draft"}
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label="Delete item"
          className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
    {children}
  </div>
);

interface MediaEditorProps {
  photos: MediaPhoto[];
  videos: MediaVideo[];
  onUpload: (
    file: File,
    onSuccess: (url: string, mediaType: "photo" | "video") => void
  ) => Promise<void>;
  onChange: (photos: MediaPhoto[], videos: MediaVideo[]) => void;
}

export const AdminMediaEditor: React.FC<MediaEditorProps> = ({
  photos,
  videos,
  onUpload,
  onChange,
}) => {
  const [newPhotoUrl, setNewPhotoUrl] = useState("");
  const [newVideoUrl, setNewVideoUrl] = useState("");

  const addPhotoUrl = () => {
    const val = newPhotoUrl.trim();
    if (!val || photos.some((p) => p.url === val)) return;
    onChange([...photos, { url: val, caption: "" }], videos);
    setNewPhotoUrl("");
  };

  const addVideoUrl = () => {
    const val = newVideoUrl.trim();
    if (!val || videos.some((v) => v.url === val)) return;
    onChange(photos, [
      ...videos,
      {
        url: val,
        title: "Attached Video",
        thumbnailUrl: getYouTubeThumbnail(val) || undefined,
      },
    ]);
    setNewVideoUrl("");
  };

  return (
    <div className="p-4 rounded-xl bg-midnight/60 border border-white/5 space-y-3 text-xs">
      <div className="font-semibold text-secondarygrey uppercase tracking-wider text-[10px]">
        Attached Photographs &amp; Optional Videos
      </div>

      {(photos.length > 0 || videos.length > 0) && (
        <div className="flex flex-wrap gap-2">
          {photos.map((p, i) => (
            <div
              key={`${p.url}-${i}`}
              className="flex items-center gap-2 p-1.5 rounded-lg bg-deepblue border border-white/10"
            >
              <img src={p.url} alt="" className="w-10 h-8 rounded object-cover" />
              <button
                type="button"
                onClick={() =>
                  onChange(
                    photos.filter((_, idx) => idx !== i),
                    videos
                  )
                }
                className="text-rose-400 hover:text-rose-300 px-1"
              >
                ✕
              </button>
            </div>
          ))}
          {videos.map((v, i) => {
            const ytThumb = v.thumbnailUrl || getYouTubeThumbnail(v.url);
            return (
              <div
                key={`${v.url}-${i}`}
                className="flex items-center gap-2 p-1.5 rounded-lg bg-deepblue border border-gold/30 text-gold"
              >
                {ytThumb ? (
                  <img src={ytThumb} alt="" className="w-10 h-8 rounded object-cover" />
                ) : (
                  <Play className="w-4 h-4 ml-1" />
                )}
                <span className="truncate max-w-[140px]">{v.url}</span>
                <button
                  type="button"
                  onClick={() =>
                    onChange(
                      photos,
                      videos.filter((_, idx) => idx !== i)
                    )
                  }
                  className="text-rose-400 px-1"
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        <div className="flex gap-1.5">
          <input
            value={newPhotoUrl}
            onChange={(e) => setNewPhotoUrl(e.target.value)}
            placeholder="Paste photo URL..."
            className="flex-1 px-2.5 py-1.5 rounded-lg bg-midnight border border-white/10 text-white"
          />
          <button
            type="button"
            onClick={addPhotoUrl}
            className="px-3 py-1.5 rounded-lg bg-ocean text-white font-semibold"
          >
            Add
          </button>
        </div>

        <div className="flex gap-1.5">
          <input
            value={newVideoUrl}
            onChange={(e) => setNewVideoUrl(e.target.value)}
            placeholder="Paste YouTube or MP4 URL..."
            className="flex-1 px-2.5 py-1.5 rounded-lg bg-midnight border border-white/10 text-white"
          />
          <button
            type="button"
            onClick={addVideoUrl}
            className="px-3 py-1.5 rounded-lg bg-ocean text-white font-semibold"
          >
            Add
          </button>
        </div>

        <label className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 cursor-pointer text-techteal font-semibold">
          <Upload className="w-3.5 h-3.5" />
          <span>Upload Photo / MP4</span>
          <input
            type="file"
            accept="image/*,video/mp4,video/webm"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              onUpload(file, (url, type) => {
                if (type === "video") {
                  onChange(photos, [...videos, { url, title: file.name }]);
                } else {
                  onChange([...photos, { url, caption: file.name }], videos);
                }
              });
            }}
          />
        </label>
      </div>
    </div>
  );
};
