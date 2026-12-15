"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Building2, Calendar, MapPin, Briefcase, Award } from "lucide-react";
import { useCmsData } from "@/context/CmsContext";
import { AffiliationCategory, RoleAffiliation } from "@/lib/cmsTypes";
import { sortLatestFirst } from "@/lib/dateUtils";
import { LightboxItem, MediaLightbox, MediaPreviewStrip } from "./MediaLightbox";

const CATEGORIES: Array<"All" | AffiliationCategory> = [
  "All",
  "POP Position",
  "Advisor Position",
  "Advisory Board",
  "Academic Affiliation",
  "Industry Affiliation",
  "Other Position",
];

export const RolesAffiliationsSection: React.FC = () => {
  const { cmsData } = useCmsData();
  const [statusFilter, setStatusFilter] = useState<"All" | "Current" | "Previous">("All");
  const [categoryFilter, setCategoryFilter] = useState<"All" | AffiliationCategory>("All");
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const roles = useMemo(() => {
    const sorted = sortLatestFirst(cmsData.rolesAndAffiliations, (r) => r.duration);
    return sorted.filter((item) => {
      if (statusFilter !== "All" && item.status !== statusFilter) return false;
      if (categoryFilter !== "All" && item.category !== categoryFilter) return false;
      return true;
    });
  }, [cmsData.rolesAndAffiliations, statusFilter, categoryFilter]);

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  return (
    <section
      id="roles"
      className="py-24 bg-deepblue-dark text-brandwhite relative overflow-hidden"
    >
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-ocean/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-techteal/10 border border-techteal/20 text-xs font-bold tracking-widest text-techteal uppercase mb-4">
            Roles &amp; Affiliations
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Professional Positions, Advisory Boards &amp; Affiliations
          </h2>
          <p className="mt-4 text-secondarygrey text-sm sm:text-base leading-relaxed">
            Executive mandates, advisory board governance, Professor of Practice (POP), academic
            partnerships, and industry leadership positions across current and previous engagements.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10 max-w-6xl mx-auto">
          <div className="inline-flex p-1 rounded-xl bg-midnight border border-white/10 gap-1">
            {(["All", "Current", "Previous"] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  statusFilter === status
                    ? "bg-gradient-to-r from-ocean to-techteal text-midnight shadow-glow-teal"
                    : "text-secondarygrey hover:text-white"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  categoryFilter === cat
                    ? "bg-techteal/15 border-techteal text-techteal"
                    : "bg-midnight/60 border-white/10 text-secondarygrey hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Roles Grid */}
        {roles.length === 0 ? (
          <div className="max-w-3xl mx-auto p-10 rounded-2xl bg-deepblue border border-white/10 text-center text-sm text-secondarygrey">
            No positions match the selected filter. Adjust filters to view all roles &amp; affiliations.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xl:gap-8">
            {roles.map((role: RoleAffiliation) => (
              <div
                key={role.id}
                className="p-7 rounded-2xl bg-deepblue border border-white/10 shadow-card-dark hover:border-techteal/40 transition-all duration-300 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      {role.logoUrl ? (
                        <div className="w-12 h-12 rounded-xl bg-white p-2 flex items-center justify-center shrink-0">
                          <Image
                            src={role.logoUrl}
                            alt={role.organization}
                            width={36}
                            height={36}
                            className="object-contain"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-ocean/20 border border-ocean/30 text-techteal flex items-center justify-center shrink-0">
                          <Building2 className="w-6 h-6" />
                        </div>
                      )}

                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-techteal">
                          {role.category}
                        </span>
                        <h3 className="font-display font-bold text-lg text-white leading-snug">
                          {role.organization}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0 border ${
                        role.status === "Current"
                          ? "bg-techteal/15 text-techteal border-techteal/40"
                          : "bg-white/5 text-secondarygrey border-white/15"
                      }`}
                    >
                      {role.status}
                    </span>
                  </div>

                  <div>
                    <div className="text-base font-semibold text-brandwhite flex items-center gap-2">
                      <Award className="w-4 h-4 text-gold shrink-0" />
                      <span>{role.designation}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondarygrey/90 mt-2">
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-ocean-light" />
                        <span>{role.duration}</span>
                      </span>
                      {role.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-ocean-light" />
                          <span>{role.location}</span>
                        </span>
                      )}
                      {role.workplaceType && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-midnight/80 border border-white/10 text-[10px]">
                          <Briefcase className="w-3 h-3 text-techteal" />
                          <span>{role.workplaceType}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-secondarygrey leading-relaxed">
                    {role.description}
                  </p>
                </div>

                {(role.photos?.length || role.videos?.length) ? (
                  <div className="pt-4 border-t border-white/10">
                    <MediaPreviewStrip
                      photos={role.photos}
                      videos={role.videos}
                      title={`${role.designation} — ${role.organization}`}
                      onSelectMedia={openLightbox}
                      compact
                    />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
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
