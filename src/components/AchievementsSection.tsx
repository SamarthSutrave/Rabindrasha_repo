"use client";

import React, { useMemo, useState } from "react";
import { Award, Calendar } from "lucide-react";
import { useCmsData } from "@/context/CmsContext";
import { sortLatestFirst } from "@/lib/dateUtils";
import { LightboxItem, MediaLightbox, MediaPreviewStrip } from "./MediaLightbox";

export const AchievementsSection: React.FC = () => {
  const { cmsData } = useCmsData();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const sortedAchievements = useMemo(
    () => sortLatestFirst(cmsData.achievements, (a) => a.date),
    [cmsData.achievements]
  );

  const categories = useMemo(() => {
    const cats = new Set(sortedAchievements.map((a) => a.category));
    return ["All", ...Array.from(cats)];
  }, [sortedAchievements]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return sortedAchievements;
    return sortedAchievements.filter((a) => a.category === selectedCategory);
  }, [sortedAchievements, selectedCategory]);

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  return (
    <section
      id="achievements"
      className="py-24 bg-deepblue-dark text-brandwhite relative overflow-hidden"
    >
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-xs font-bold tracking-widest text-gold uppercase mb-4">
            Milestones &amp; Recognition
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Executive Achievements &amp; Career Milestones
          </h2>
          <p className="mt-4 text-secondarygrey text-sm sm:text-base leading-relaxed">
            Recognitions across maritime executive leadership, aviation licensing, academic
            distinction, and Industry 4.0 capability development.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-ocean to-techteal text-midnight border-techteal shadow-glow-teal"
                  : "bg-midnight/60 border-white/10 text-secondarygrey hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Milestones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8 animate-in fade-in duration-200">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="p-6 sm:p-7 rounded-2xl bg-deepblue border border-white/10 shadow-card-dark hover:border-gold/40 transition-all duration-300 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between mb-4 gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold/10 text-gold border border-gold/30">
                    {item.category}
                  </span>
                  <span className="font-mono text-xs text-secondarygrey/80 font-semibold flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-techteal" />
                    {item.date}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-1 flex items-start gap-2">
                  <Award className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <span>{item.title}</span>
                </h3>
                <div className="text-xs text-techteal font-medium mb-3 pl-7">
                  {item.subtitle}
                </div>
                <p className="text-xs sm:text-sm text-secondarygrey leading-relaxed">
                  {item.details}
                </p>
              </div>

              {(item.photos?.length || item.videos?.length) ? (
                <div className="pt-4 border-t border-white/5">
                  <MediaPreviewStrip
                    photos={item.photos}
                    videos={item.videos}
                    title={item.title}
                    onSelectMedia={openLightbox}
                    compact
                  />
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <MediaLightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
};
