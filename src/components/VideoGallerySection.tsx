"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Play, Video, Calendar, Maximize2, PlusCircle } from "lucide-react";
import { useCmsData } from "@/context/CmsContext";
import { VideoPost } from "@/lib/cmsTypes";
import { getYouTubeThumbnail } from "@/lib/youtube";
import { getSortableDateWeight } from "@/lib/dateUtils";
import { LightboxItem, MediaLightbox } from "./MediaLightbox";

export const VideoGallerySection: React.FC = () => {
  const { cmsData } = useCmsData();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeVideoIdx, setActiveVideoIdx] = useState<number | null>(null);

  const sortedVideos = useMemo(() => {
    return [...(cmsData.videos || [])]
      .filter((v) => v.published !== false)
      .sort((a, b) => {
        const orderA = Number.isFinite(a.order) ? a.order : 9999;
        const orderB = Number.isFinite(b.order) ? b.order : 9999;
        if (orderA !== orderB) return orderA - orderB;
        return getSortableDateWeight(b.date) - getSortableDateWeight(a.date);
      });
  }, [cmsData.videos]);

  const categories = useMemo(() => {
    const set = new Set(sortedVideos.map((v) => v.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [sortedVideos]);

  const filteredVideos = useMemo(() => {
    if (selectedCategory === "All") return sortedVideos;
    return sortedVideos.filter((v) => v.category === selectedCategory);
  }, [sortedVideos, selectedCategory]);

  const lightboxItems: LightboxItem[] = filteredVideos.map((v) => ({
    type: "video",
    url: v.youtubeUrl,
    title: v.title,
    caption: `${v.category}${v.date ? ` · ${v.date}` : ""}${
      v.description ? ` — ${v.description}` : ""
    }`,
    thumbnailUrl: getYouTubeThumbnail(v.youtubeUrl) || undefined,
  }));

  return (
    <section
      id="videos"
      className="py-20 bg-midnight text-brandwhite relative overflow-hidden border-t border-white/5"
    >
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-techteal/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-techteal/10 border border-techteal/25 text-xs font-bold tracking-widest text-techteal uppercase mb-3">
              <Video className="w-3.5 h-3.5" />
              <span>Featured Video Blocks</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Talks, Insights &amp; Video Presentations
            </h2>
            <p className="mt-2.5 text-secondarygrey text-sm sm:text-base max-w-3xl leading-relaxed">
              Arranged cleanly in sequence. Click any video block to expand and play directly inside
              this interface without leaving the page.
            </p>
          </div>

          {categories.length > 2 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-ocean to-techteal text-midnight border-techteal shadow-glow-teal"
                      : "bg-deepblue border-white/10 text-secondarygrey hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Ordered Small Video Blocks Grid */}
        {filteredVideos.length === 0 ? (
          <div className="p-8 sm:p-10 rounded-2xl bg-deepblue/60 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-secondarygrey">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-techteal/10 border border-techteal/20 text-techteal flex items-center justify-center shrink-0">
                <Video className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-white">
                  Video Showcase Ready
                </div>
                <p className="text-xs text-secondarygrey/80">
                  Paste any YouTube link in Content Manager to publish ordered, in-page playable
                  video blocks here.
                </p>
              </div>
            </div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-techteal hover:text-midnight border border-white/10 text-xs font-bold uppercase tracking-wider text-techteal transition-all shrink-0"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Add Video in Admin</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredVideos.map((vid: VideoPost, idx: number) => {
              const thumb = getYouTubeThumbnail(vid.youtubeUrl);

              return (
                <div
                  key={vid.id}
                  onClick={() => setActiveVideoIdx(idx)}
                  onKeyDown={(e) => e.key === "Enter" && setActiveVideoIdx(idx)}
                  role="button"
                  tabIndex={0}
                  className="group rounded-2xl bg-deepblue border border-white/10 hover:border-techteal/60 shadow-card-dark overflow-hidden cursor-pointer flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Thumbnail with Play Overlay */}
                  <div className="relative aspect-video w-full bg-midnight overflow-hidden">
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={vid.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-midnight to-deepblue text-techteal">
                        <Video className="w-8 h-8" />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-midnight/35 group-hover:bg-midnight/15 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-techteal/95 text-midnight flex items-center justify-center shadow-glow-teal group-hover:scale-110 transition-transform duration-200">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>

                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-midnight/85 border border-white/10 text-[10px] font-mono font-bold text-techteal">
                      #{idx + 1} · {vid.category || "Video"}
                    </span>

                    <span className="absolute top-2.5 right-2.5 p-1.5 rounded-md bg-midnight/85 border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5 text-techteal" />
                    </span>
                  </div>

                  {/* Metadata */}
                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-bold text-sm sm:text-base text-white group-hover:text-techteal transition-colors line-clamp-2 leading-snug">
                        {vid.title}
                      </h3>
                      {vid.description && (
                        <p className="text-xs text-secondarygrey mt-1.5 line-clamp-2 leading-relaxed">
                          {vid.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-2.5 border-t border-white/5 flex items-center justify-between text-[11px] text-secondarygrey/80">
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Calendar className="w-3 h-3 text-ocean-light" />
                        {vid.date}
                      </span>
                      <span className="text-techteal font-semibold inline-flex items-center gap-1">
                        <Play className="w-3 h-3 fill-current" />
                        Play Here
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Inline Full-Interface Video Player Modal (No YouTube Redirect) */}
      <MediaLightbox
        items={lightboxItems}
        currentIndex={activeVideoIdx}
        onClose={() => setActiveVideoIdx(null)}
        onNavigate={setActiveVideoIdx}
      />
    </section>
  );
};
