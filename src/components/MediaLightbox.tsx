"use client";

import React, { useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Play, Image as ImageIcon, Video } from "lucide-react";
import { MediaPhoto, MediaVideo } from "@/lib/cmsTypes";
import { getYouTubeEmbedUrl, getYouTubeThumbnail } from "@/lib/youtube";

export interface LightboxItem {
  type: "photo" | "video";
  url: string;
  title?: string;
  caption?: string;
  thumbnailUrl?: string;
}

interface MediaLightboxProps {
  items: LightboxItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export { getYouTubeEmbedUrl, getYouTubeThumbnail };

export const MediaLightbox: React.FC<MediaLightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && items.length > 1) {
        onNavigate((currentIndex + 1) % items.length);
      }
      if (e.key === "ArrowLeft" && items.length > 1) {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (!isOpen || currentIndex === null) return null;
  const active = items[currentIndex];
  const ytEmbed =
    active.type === "video" ? getYouTubeEmbedUrl(active.url, true) : null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-midnight-deep/95 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-deepblue border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="px-5 py-3.5 bg-midnight/80 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="p-1.5 rounded-lg bg-techteal/10 text-techteal shrink-0">
              {active.type === "video" ? (
                <Video className="w-4 h-4" />
              ) : (
                <ImageIcon className="w-4 h-4" />
              )}
            </span>
            <div className="min-w-0">
              <div className="text-sm font-display font-bold text-white truncate">
                {active.title || "Media Preview"}
              </div>
              {active.caption && (
                <div className="text-xs text-secondarygrey truncate">
                  {active.caption}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {items.length > 1 && (
              <span className="text-xs font-mono text-secondarygrey">
                {currentIndex + 1} / {items.length}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 text-secondarygrey hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Viewer Stage (Inline Video / Large Photo) */}
        <div className="relative flex-1 bg-midnight-deep flex items-center justify-center min-h-[320px] sm:min-h-[500px] p-4 sm:p-6">
          {active.type === "video" ? (
            ytEmbed ? (
              <iframe
                key={ytEmbed}
                src={ytEmbed}
                title={active.title || "Inline Video Player"}
                className="w-full aspect-video max-h-[70vh] rounded-xl border border-white/10 shadow-2xl"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <video
                key={active.url}
                src={active.url}
                controls
                autoPlay
                className="w-full max-h-[70vh] rounded-xl border border-white/10 bg-black"
              />
            )
          ) : (
            <img
              src={active.url}
              alt={active.caption || active.title || "Preview"}
              className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg select-none"
            />
          )}

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((currentIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous media"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-midnight/85 border border-white/15 text-white hover:border-techteal hover:text-techteal flex items-center justify-center shadow-lg transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                aria-label="Next media"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-midnight/85 border border-white/15 text-white hover:border-techteal hover:text-techteal flex items-center justify-center shadow-lg transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail Strip */}
        {items.length > 1 && (
          <div className="px-5 py-3 bg-midnight/90 border-t border-white/10 flex items-center gap-2.5 overflow-x-auto">
            {items.map((item, idx) => {
              const ytThumb =
                item.type === "video"
                  ? item.thumbnailUrl || getYouTubeThumbnail(item.url)
                  : null;
              return (
                <button
                  key={`${item.url}-${idx}`}
                  type="button"
                  onClick={() => onNavigate(idx)}
                  className={`relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    idx === currentIndex
                      ? "border-techteal scale-105"
                      : "border-white/10 opacity-60 hover:opacity-100"
                  }`}
                >
                  {item.type === "video" ? (
                    ytThumb ? (
                      <div className="relative w-full h-full">
                        <img
                          src={ytThumb}
                          alt={item.title || "Video"}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-midnight/40 flex items-center justify-center text-techteal">
                          <Play className="w-4 h-4 fill-current" />
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full bg-deepblue flex items-center justify-center text-techteal">
                        <Play className="w-4 h-4 fill-current" />
                      </div>
                    )
                  ) : (
                    <img
                      src={item.url}
                      alt={item.caption || "Thumbnail"}
                      className="w-full h-full object-cover"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

interface MediaStripProps {
  photos?: MediaPhoto[];
  videos?: MediaVideo[];
  title?: string;
  onSelectMedia: (items: LightboxItem[], index: number) => void;
  compact?: boolean;
}

export const MediaPreviewStrip: React.FC<MediaStripProps> = ({
  photos = [],
  videos = [],
  title,
  onSelectMedia,
  compact = false,
}) => {
  const combined: LightboxItem[] = [
    ...photos.map((p) => ({
      type: "photo" as const,
      url: p.url,
      title: title,
      caption: p.caption || p.alt,
    })),
    ...videos.map((v) => ({
      type: "video" as const,
      url: v.url,
      title: v.title || title,
      caption: "Video Player",
      thumbnailUrl: v.thumbnailUrl || getYouTubeThumbnail(v.url) || undefined,
    })),
  ];

  if (combined.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2.5">
      {combined.map((item, idx) => (
        <button
          key={`${item.url}-${idx}`}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectMedia(combined, idx);
          }}
          className={`group relative rounded-xl overflow-hidden border border-white/15 hover:border-techteal transition-all bg-midnight ${
            compact ? "w-20 h-14" : "w-28 h-20 sm:w-32 sm:h-24"
          }`}
        >
          {item.type === "video" ? (
            item.thumbnailUrl ? (
              <div className="relative w-full h-full">
                <img
                  src={item.thumbnailUrl}
                  alt={item.title || "Video thumbnail"}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-midnight/35 flex items-center justify-center">
                  <div className="w-7 h-7 rounded-full bg-techteal text-midnight flex items-center justify-center shadow-glow-teal group-hover:scale-110 transition-transform">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-deepblue text-techteal gap-1">
                <Play className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-semibold text-white/80">Video</span>
              </div>
            )
          ) : (
            <img
              src={item.url}
              alt={item.caption || title || "Gallery thumbnail"}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          )}
          <div className="absolute inset-0 bg-midnight/15 group-hover:bg-transparent transition-colors" />
        </button>
      ))}
    </div>
  );
};
