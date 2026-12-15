"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { GraduationCap, Award, Calendar, BookOpen, Trophy } from "lucide-react";
import { useCmsData } from "@/context/CmsContext";
import { sortLatestFirst } from "@/lib/dateUtils";
import { LightboxItem, MediaLightbox, MediaPreviewStrip } from "./MediaLightbox";

export const EducationSection: React.FC = () => {
  const { cmsData } = useCmsData();
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const sortedEducation = useMemo(
    () => sortLatestFirst(cmsData.education, (e) => e.period),
    [cmsData.education]
  );

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  return (
    <section
      id="education"
      className="py-24 bg-lightbg text-midnight relative overflow-hidden"
    >
      <div className="w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight/5 border border-midnight/10 text-xs font-bold tracking-widest text-ocean uppercase mb-4">
            Academic Grounding
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-midnight tracking-tight">
            Distinguished Educational Foundations
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Rigorous academic grounding in Mechanical Engineering paired with advanced postgraduate
            specialisation in Data Science, Computational Intelligence, and Autonomous Systems.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {sortedEducation.map((edu) => (
            <div
              key={edu.id}
              className="relative rounded-2xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header: Institution & Logo */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3.5">
                    {edu.logoUrl ? (
                      <div className="w-14 h-14 rounded-xl p-2 bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                        <Image
                          src={edu.logoUrl}
                          alt={edu.institution}
                          width={44}
                          height={44}
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-ocean/10 text-ocean flex items-center justify-center shrink-0">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                    )}

                    <div>
                      <span className="text-[11px] font-semibold tracking-wider uppercase text-ocean">
                        {edu.badge || "Academic Degree"}
                      </span>
                      <h3 className="font-display font-bold text-lg text-midnight leading-snug">
                        {edu.institution}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Qualification Title */}
                <div className="mb-4">
                  <div className="text-xl font-bold text-slate-900 group-hover:text-ocean transition-colors">
                    {edu.qualification}
                  </div>

                  {edu.associatedArea && (
                    <div className="text-xs font-medium text-slate-500 mt-1">
                      Focus: {edu.associatedArea}
                    </div>
                  )}
                </div>

                {/* Timeline & Grade Badge */}
                <div className="flex flex-wrap items-center gap-3 py-3 border-y border-slate-100 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-500 font-mono font-medium">
                    <Calendar className="w-3.5 h-3.5 text-ocean" />
                    <span>{edu.period}</span>
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <Award className="w-3.5 h-3.5" />
                    <span>{edu.grade}</span>
                  </span>
                </div>

                {/* Specialisation or Key Activities */}
                {edu.specialisation && (
                  <div className="mt-5 space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-ocean" />
                      <span>Specialisation:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.specialisation.map((spec) => (
                        <span
                          key={spec}
                          className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {edu.activities && (
                  <div className="mt-5 space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-gold-dark" />
                      <span>Honors &amp; College Activities:</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {edu.activities.map((act) => (
                        <li key={act} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-dark" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {(edu.photos?.length || edu.videos?.length) ? (
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <MediaPreviewStrip
                    photos={edu.photos}
                    videos={edu.videos}
                    title={edu.institution}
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
