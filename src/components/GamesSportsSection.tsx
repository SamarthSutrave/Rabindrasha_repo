"use client";

import React, { useMemo, useState } from "react";
import { Trophy, Calendar, Award } from "lucide-react";
import { useCmsData } from "@/context/CmsContext";
import { sortLatestFirst } from "@/lib/dateUtils";
import { LightboxItem, MediaLightbox, MediaPreviewStrip } from "./MediaLightbox";

export const GamesSportsSection: React.FC = () => {
  const { cmsData } = useCmsData();
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const sortedSports = useMemo(
    () => sortLatestFirst(cmsData.sports, (s) => s.date),
    [cmsData.sports]
  );

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  return (
    <section
      id="sports"
      className="py-24 bg-lightbg text-midnight relative overflow-hidden"
    >
      <div className="w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight/5 border border-midnight/10 text-xs font-bold tracking-widest text-ocean uppercase mb-4">
            <Trophy className="w-3.5 h-3.5 text-gold-dark" />
            <span>Games &amp; Sports</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-midnight tracking-tight">
            Athletics, Sportsmanship &amp; Outdoor Pursuits
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            A lifelong commitment to physical discipline, outdoor sports, teamwork, and precision
            aviation beyond the engineering office.
          </p>
        </div>

        {/* Sports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {sortedSports.map((sport) => (
            <div
              key={sport.id}
              className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 text-gold-dark border border-gold/30 text-[11px] font-bold uppercase tracking-wider">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>Sports &amp; Activity</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-ocean" />
                    {sport.date}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-midnight">
                  {sport.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {sport.description}
                </p>

                {sport.achievements && (
                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-800">
                    <Award className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold">Recognition:</strong>{" "}
                      {sport.achievements}
                    </div>
                  </div>
                )}
              </div>

              {(sport.photos?.length || sport.videos?.length) ? (
                <div className="pt-4 border-t border-slate-100">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    Activity Photographs &amp; Media
                  </div>
                  <MediaPreviewStrip
                    photos={sport.photos}
                    videos={sport.videos}
                    title={sport.title}
                    onSelectMedia={openLightbox}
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
