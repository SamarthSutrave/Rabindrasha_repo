"use client";

import React, { useMemo, useState } from "react";
import {
  Linkedin,
  ExternalLink,
  Clock,
  Search,
  BookOpen,
  Calendar,
  X,
  Images,
  Video,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";
import { useCmsData } from "@/context/CmsContext";
import { InsightCategory, InsightItem } from "@/lib/cmsTypes";
import { sortLatestFirst } from "@/lib/dateUtils";
import { LightboxItem, MediaLightbox, MediaPreviewStrip } from "./MediaLightbox";

const INSIGHT_CATEGORIES: Array<"All" | InsightCategory> = [
  "All",
  "Blog",
  "Article",
  "Publication",
  "News",
  "Technology Insight",
  "LinkedIn Insight",
];

export const InsightsSection: React.FC = () => {
  const { cmsData, insightFilter, setInsightFilter } = useCmsData();
  const [searchQuery, setSearchQuery] = useState("");
  const [activePost, setActivePost] = useState<InsightItem | null>(null);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredInsights = useMemo(() => {
    const sorted = sortLatestFirst(cmsData.insights, (item) => item.date);
    return sorted.filter((item) => {
      if (insightFilter !== "All" && item.category !== insightFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [cmsData.insights, insightFilter, searchQuery]);

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  return (
    <section
      id="insights"
      className="py-24 bg-midnight-deep text-brandwhite relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-ocean/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-techteal/10 border border-techteal/25 text-xs font-bold tracking-widest text-techteal uppercase mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Blogs, Articles, Publications &amp; News</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Insights, Publications &amp; Executive Thought Leadership
            </h2>
            <p className="mt-3 text-secondarygrey text-sm sm:text-base max-w-3xl leading-relaxed">
              Blogs, technical articles, professional publications, maritime &amp; engineering news,
              and LinkedIn perspectives — published latest first.
            </p>
          </div>

          <a
            href={PROFILE_DATA.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shrink-0 w-fit"
          >
            <Linkedin className="w-4 h-4 fill-current" />
            <span>Follow on LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-10 p-4 rounded-2xl bg-deepblue/70 border border-white/10">
          <div className="flex flex-wrap gap-2">
            {INSIGHT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setInsightFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  insightFilter === cat
                    ? "bg-gradient-to-r from-ocean to-techteal text-midnight shadow-glow-teal"
                    : "bg-midnight/60 text-secondarygrey border border-white/10 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full xl:w-80">
            <Search className="w-4 h-4 text-secondarygrey/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, blogs, news..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-midnight border border-white/10 text-xs text-white placeholder-secondarygrey/50 focus:outline-none focus:border-techteal"
            />
          </div>
        </div>

        {/* Insights Grid */}
        {filteredInsights.length === 0 ? (
          <div className="p-12 rounded-2xl bg-deepblue border border-white/10 text-center text-sm text-secondarygrey">
            No insights matched your search or selected category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
            {filteredInsights.map((post) => {
              const photoCount = post.photos?.length || 0;
              const videoCount = post.videos?.length || 0;

              return (
                <article
                  key={post.id}
                  className="rounded-2xl bg-deepblue border border-white/10 shadow-card-dark hover:border-techteal/50 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    {/* Cover Photograph */}
                    <div
                      onClick={() => setActivePost(post)}
                      className="relative h-48 w-full overflow-hidden bg-midnight cursor-pointer"
                    >
                      <img
                        src={post.coverPhoto}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-deepblue via-transparent to-transparent" />

                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-midnight/85 text-techteal border border-techteal/30">
                        {post.category}
                      </span>

                      {(photoCount > 1 || videoCount > 0) && (
                        <div className="absolute top-3 right-3 flex items-center gap-1.5">
                          {photoCount > 1 && (
                            <span className="px-2 py-0.5 rounded-md bg-midnight/85 border border-white/10 text-[10px] text-white flex items-center gap-1">
                              <Images className="w-3 h-3 text-techteal" />
                              {photoCount}
                            </span>
                          )}
                          {videoCount > 0 && (
                            <span className="px-2 py-0.5 rounded-md bg-midnight/85 border border-white/10 text-[10px] text-white flex items-center gap-1">
                              <Video className="w-3 h-3 text-gold" />
                              {videoCount}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between text-xs text-secondarygrey/80">
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Calendar className="w-3.5 h-3.5 text-ocean-light" />
                          <span>{post.date}</span>
                        </span>
                        {post.readTime && (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                            <Clock className="w-3 h-3" />
                            <span>{post.readTime}</span>
                          </span>
                        )}
                      </div>

                      <h3
                        onClick={() => setActivePost(post)}
                        className="font-display font-bold text-lg text-white group-hover:text-techteal transition-colors leading-snug cursor-pointer"
                      >
                        {post.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-secondarygrey leading-relaxed line-clamp-3">
                        {post.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Actions */}
                  <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="text-xs font-semibold text-techteal hover:text-white transition-colors"
                    >
                      Read Full Entry →
                    </button>

                    {post.externalUrl && (
                      <a
                        href={post.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-secondarygrey hover:text-techteal transition-colors"
                      >
                        <span>External Link</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Full Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActivePost(null)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] bg-deepblue rounded-3xl border border-white/15 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8 border-b border-white/10 bg-midnight/60 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-techteal/15 text-techteal border border-techteal/30">
                    {activePost.category}
                  </span>
                  <span className="text-xs font-mono text-secondarygrey">
                    {activePost.date}
                  </span>
                  {activePost.readTime && (
                    <span className="text-xs text-secondarygrey/70">
                      · {activePost.readTime}
                    </span>
                  )}
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                  {activePost.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 flex items-center justify-center text-secondarygrey hover:text-white shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="relative h-64 w-full rounded-2xl overflow-hidden bg-midnight border border-white/10">
                <img
                  src={activePost.coverPhoto}
                  alt={activePost.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-sm sm:text-base text-brandwhite font-medium leading-relaxed">
                {activePost.description}
              </p>

              {activePost.content && (
                <div className="text-sm text-secondarygrey leading-relaxed whitespace-pre-line">
                  {activePost.content}
                </div>
              )}

              {(activePost.photos?.length || activePost.videos?.length) ? (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-techteal mb-3">
                    Attached Photographs &amp; Videos
                  </h4>
                  <MediaPreviewStrip
                    photos={activePost.photos}
                    videos={activePost.videos}
                    title={activePost.title}
                    onSelectMedia={openLightbox}
                  />
                </div>
              ) : null}

              {activePost.externalUrl && (
                <div className="pt-4 border-t border-white/10 flex justify-end">
                  <a
                    href={activePost.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Open Original Publication</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <MediaLightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
};
