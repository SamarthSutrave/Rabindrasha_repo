"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  Briefcase,
  Calendar,
  MapPin,
  ChevronDown,
  ChevronUp,
  Layers,
  Building2,
} from "lucide-react";
import { CareerRole } from "@/lib/cmsTypes";
import { useCmsData } from "@/context/CmsContext";
import { sortLatestFirst } from "@/lib/dateUtils";
import { LightboxItem, MediaLightbox, MediaPreviewStrip } from "./MediaLightbox";

export const Timeline: React.FC = () => {
  const { cmsData } = useCmsData();
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const sortedExperience = useMemo(
    () => sortLatestFirst(cmsData.experience, (r) => r.period),
    [cmsData.experience]
  );

  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({
    "irs-cto": true,
    "cems-advisory": true,
  });

  const toggleExpand = (id: string) => {
    setExpandedRoles((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  return (
    <section
      id="experience"
      className="py-24 bg-midnight text-brandwhite relative overflow-hidden"
    >
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-ocean/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-techteal/10 border border-techteal/20 text-xs font-bold tracking-widest text-techteal uppercase mb-4">
            Professional Experience
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Over Three Decades of Engineering &amp; Technology Leadership
          </h2>
          <p className="mt-4 text-secondarygrey text-sm sm:text-base leading-relaxed">
            Executive leadership spanning maritime digitalization at Indian Register of Shipping,
            maritime advisory governance at CEMS, and 27 years at Tata Technologies following early
            automotive engineering at Tata Motors.
          </p>
        </div>

        {/* Executive Tenure Highlights Banner */}
        <div className="max-w-6xl mx-auto mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-deepblue/85 border border-techteal/30 flex items-center gap-4 shadow-card-dark">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-ocean to-techteal text-white font-display font-bold text-lg flex items-center justify-center shrink-0 shadow-glow-teal">
              IRS
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-techteal">
                Current Position · 03/2024 – Present
              </div>
              <div className="font-display font-bold text-lg text-white">
                Indian Register of Shipping
              </div>
              <div className="text-xs text-secondarygrey">
                Chief Technology Officer · Mumbai, Maharashtra, India (On-site)
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-deepblue/80 border border-white/10 flex items-center gap-4 shadow-card-dark">
            <div className="w-14 h-14 rounded-xl bg-white p-2.5 flex items-center justify-center shrink-0 shadow-sm">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg"
                alt="Tata Group Logo"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-ocean-light">
                Cumulative Tenure · 27 Years
              </div>
              <div className="font-display font-bold text-lg text-white">
                Tata Technologies
              </div>
              <div className="text-xs text-secondarygrey">
                04/1997 – 03/2024 · Strategic Projects &amp; Global Engineering Practice
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Career Timeline Container */}
        <div className="max-w-6xl mx-auto relative pl-6 sm:pl-10">
          <div className="absolute left-[15px] sm:left-[23px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-techteal via-ocean to-violet opacity-60" />

          <div className="space-y-8">
            {sortedExperience.map((role: CareerRole, index: number) => {
              const isExpanded = Boolean(expandedRoles[role.id]);
              const isFirst = index === 0;

              return (
                <div key={role.id} className="relative group">
                  {/* Timeline Node Dot */}
                  <div
                    className={`absolute -left-[30px] sm:-left-[38px] top-6 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
                      isFirst
                        ? "bg-techteal border-midnight shadow-glow-teal text-midnight"
                        : "bg-deepblue border-ocean text-ocean-light"
                    }`}
                  >
                    <Briefcase className="w-4 h-4" />
                  </div>

                  {/* Milestone Card */}
                  <div
                    className={`rounded-2xl transition-all duration-300 border ${
                      isExpanded
                        ? "bg-deepblue border-techteal/40 shadow-card-dark"
                        : "bg-deepblue/60 border-white/10 hover:border-white/20"
                    }`}
                  >
                    {/* Header Bar */}
                    <div
                      onClick={() => toggleExpand(role.id)}
                      className="p-6 sm:p-7 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-xs font-bold uppercase tracking-wider text-techteal">
                            {role.company}
                          </span>
                          <span className="text-white/20">•</span>
                          <span className="text-xs text-secondarygrey">
                            {role.employmentType}
                          </span>
                          {role.workplaceType && (
                            <>
                              <span className="text-white/20">•</span>
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-ocean/20 text-ocean-light border border-ocean/30">
                                {role.workplaceType}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                          {role.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-secondarygrey/90 pt-1">
                          <span className="inline-flex items-center gap-1.5 font-mono">
                            <Calendar className="w-3.5 h-3.5 text-ocean-light" />
                            <span>{role.period}</span>
                            {role.duration && (
                              <span className="text-secondarygrey/65 font-sans">
                                ({role.duration})
                              </span>
                            )}
                          </span>

                          {role.location && (
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-ocean-light" />
                              <span>{role.location}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label={isExpanded ? "Collapse role" : "Expand role"}
                        className="self-end md:self-center w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-secondarygrey hover:text-white transition-colors"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-techteal" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </button>
                    </div>

                    {/* Expandable Content Body */}
                    {isExpanded && (
                      <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2 border-t border-white/5 space-y-6 animate-in fade-in duration-200">
                        <p className="text-sm text-secondarygrey leading-relaxed">
                          {role.summary}
                        </p>

                        {role.responsibilities && role.responsibilities.length > 0 && (
                          <div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-white/90 mb-3 flex items-center gap-2">
                              <Layers className="w-3.5 h-3.5 text-techteal" />
                              <span>Key Responsibilities &amp; Focus:</span>
                            </h4>
                            <ul className="space-y-2 text-xs sm:text-sm text-secondarygrey">
                              {role.responsibilities.map((resp, i) => (
                                <li key={i} className="flex items-start gap-2.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-techteal mt-2 shrink-0" />
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {role.skills && role.skills.length > 0 && (
                          <div>
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-secondarygrey/70 mb-2">
                              Associated Expertise &amp; Methodologies
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {role.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-midnight/80 border border-white/10 text-white hover:border-techteal/50 transition-colors"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {(role.photos?.length || role.videos?.length) ? (
                          <div>
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-secondarygrey/70 mb-2.5 flex items-center gap-1.5">
                              <Building2 className="w-3.5 h-3.5 text-techteal" />
                              <span>Supporting Photographs &amp; Media</span>
                            </div>
                            <MediaPreviewStrip
                              photos={role.photos}
                              videos={role.videos}
                              title={`${role.title} — ${role.company}`}
                              onSelectMedia={openLightbox}
                            />
                          </div>
                        ) : null}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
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
