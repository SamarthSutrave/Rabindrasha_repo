"use client";

import React, { useMemo, useState } from "react";
import { Images, Video, Play, Expand, Filter } from "lucide-react";
import { useCmsData } from "@/context/CmsContext";
import { UnifiedMediaEntry } from "@/lib/cmsTypes";
import { extractYear, sortLatestFirst } from "@/lib/dateUtils";
import { getYouTubeThumbnail } from "@/lib/youtube";
import { LightboxItem, MediaLightbox } from "./MediaLightbox";

export const UnifiedGallerySection: React.FC = () => {
  const { cmsData } = useCmsData();
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [yearFilter, setYearFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<"all" | "photo" | "video">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Automatically aggregate & deduplicate all published photographs and videos across all sections
  const aggregatedMedia = useMemo(() => {
    const byUrl = new Map<string, UnifiedMediaEntry>();

    const register = (entry: Omit<UnifiedMediaEntry, "id" | "year">) => {
      if (!entry.url || !entry.url.trim()) return;
      const normalized = entry.url.trim();
      if (byUrl.has(normalized)) return; // Deduplicate media across sections
      const year = extractYear(entry.date) || "Archive";
      const thumb =
        entry.type === "video"
          ? entry.thumbnailUrl || getYouTubeThumbnail(normalized) || undefined
          : entry.thumbnailUrl;
      byUrl.set(normalized, {
        ...entry,
        url: normalized,
        thumbnailUrl: thumb,
        year,
        id: `media-${byUrl.size + 1}`,
      });
    };

    // 0. Dedicated Video Showcase posts
    for (const vid of cmsData.videos || []) {
      if (vid.published === false) continue;
      register({
        type: "video",
        url: vid.youtubeUrl,
        title: vid.title,
        caption: vid.category,
        thumbnailUrl: getYouTubeThumbnail(vid.youtubeUrl) || undefined,
        sectionCategory: "Videos",
        date: vid.date,
      });
    }

    // 1. Events
    for (const evt of cmsData.events) {
      if (evt.published === false) continue;
      evt.photos?.forEach((p) =>
        register({
          type: "photo",
          url: p.url,
          title: evt.title,
          caption: p.caption || evt.organizer,
          sectionCategory: "Events",
          date: evt.date,
        })
      );
      evt.videos?.forEach((v) =>
        register({
          type: "video",
          url: v.url,
          title: v.title || evt.title,
          caption: evt.organizer,
          thumbnailUrl: v.thumbnailUrl,
          sectionCategory: "Events",
          date: evt.date,
        })
      );
    }

    // 2. Games & Sports
    for (const sport of cmsData.sports) {
      if (sport.published === false) continue;
      sport.photos?.forEach((p) =>
        register({
          type: "photo",
          url: p.url,
          title: sport.title,
          caption: p.caption || sport.achievements,
          sectionCategory: "Sports",
          date: sport.date,
        })
      );
      sport.videos?.forEach((v) =>
        register({
          type: "video",
          url: v.url,
          title: v.title || sport.title,
          caption: sport.achievements,
          thumbnailUrl: v.thumbnailUrl,
          sectionCategory: "Sports",
          date: sport.date,
        })
      );
    }

    // 3. Projects
    for (const proj of cmsData.projects) {
      if (proj.published === false) continue;
      proj.photos?.forEach((p) =>
        register({
          type: "photo",
          url: p.url,
          title: proj.title,
          caption: p.caption || proj.organization,
          sectionCategory: "Projects",
          date: proj.period,
        })
      );
      proj.videos?.forEach((v) =>
        register({
          type: "video",
          url: v.url,
          title: v.title || proj.title,
          caption: proj.organization,
          thumbnailUrl: v.thumbnailUrl,
          sectionCategory: "Projects",
          date: proj.period,
        })
      );
    }

    // 4. Achievements
    for (const ach of cmsData.achievements) {
      if (ach.published === false) continue;
      ach.photos?.forEach((p) =>
        register({
          type: "photo",
          url: p.url,
          title: ach.title,
          caption: p.caption || ach.subtitle,
          sectionCategory: "Achievements",
          date: ach.date,
        })
      );
      ach.videos?.forEach((v) =>
        register({
          type: "video",
          url: v.url,
          title: v.title || ach.title,
          caption: ach.subtitle,
          thumbnailUrl: v.thumbnailUrl,
          sectionCategory: "Achievements",
          date: ach.date,
        })
      );
    }

    // 5. Insights (Blogs, Articles, Publications, News)
    for (const ins of cmsData.insights) {
      if (ins.published === false) continue;
      if (ins.coverPhoto) {
        register({
          type: "photo",
          url: ins.coverPhoto,
          title: ins.title,
          caption: ins.category,
          sectionCategory: "Insights",
          date: ins.date,
        });
      }
      ins.photos?.forEach((p) =>
        register({
          type: "photo",
          url: p.url,
          title: ins.title,
          caption: p.caption || ins.category,
          sectionCategory: "Insights",
          date: ins.date,
        })
      );
      ins.videos?.forEach((v) =>
        register({
          type: "video",
          url: v.url,
          title: v.title || ins.title,
          caption: ins.category,
          thumbnailUrl: v.thumbnailUrl,
          sectionCategory: "Insights",
          date: ins.date,
        })
      );
    }

    // 6. Roles & Affiliations
    for (const role of cmsData.rolesAndAffiliations) {
      if (role.published === false) continue;
      role.photos?.forEach((p) =>
        register({
          type: "photo",
          url: p.url,
          title: `${role.designation} — ${role.organization}`,
          caption: p.caption || role.category,
          sectionCategory: "Roles",
          date: role.duration,
        })
      );
      role.videos?.forEach((v) =>
        register({
          type: "video",
          url: v.url,
          title: v.title || role.organization,
          caption: role.designation,
          thumbnailUrl: v.thumbnailUrl,
          sectionCategory: "Roles",
          date: role.duration,
        })
      );
    }

    // 7. Career Timeline
    for (const exp of cmsData.experience) {
      if (exp.published === false) continue;
      exp.photos?.forEach((p) =>
        register({
          type: "photo",
          url: p.url,
          title: `${exp.title} — ${exp.company}`,
          caption: p.caption,
          sectionCategory: "Career",
          date: exp.period,
        })
      );
      exp.videos?.forEach((v) =>
        register({
          type: "video",
          url: v.url,
          title: v.title || exp.company,
          thumbnailUrl: v.thumbnailUrl,
          sectionCategory: "Career",
          date: exp.period,
        })
      );
    }

    // 8. Certifications
    for (const cert of cmsData.certifications) {
      if (cert.published === false) continue;
      cert.photos?.forEach((p) =>
        register({
          type: "photo",
          url: p.url,
          title: cert.title,
          caption: p.caption || cert.issuingBody,
          sectionCategory: "Certifications",
          date: cert.issueDate,
        })
      );
      cert.videos?.forEach((v) =>
        register({
          type: "video",
          url: v.url,
          title: v.title || cert.title,
          thumbnailUrl: v.thumbnailUrl,
          sectionCategory: "Certifications",
          date: cert.issueDate,
        })
      );
    }

    return sortLatestFirst(Array.from(byUrl.values()), (m) => m.date);
  }, [cmsData]);

  const categories = useMemo(() => {
    const set = new Set(aggregatedMedia.map((m) => m.sectionCategory));
    return ["All", ...Array.from(set)];
  }, [aggregatedMedia]);

  const years = useMemo(() => {
    const set = new Set(aggregatedMedia.map((m) => m.year));
    const sorted = Array.from(set).sort((a, b) => {
      if (a === "Present") return -1;
      if (b === "Present") return 1;
      return b.localeCompare(a);
    });
    return ["All", ...sorted];
  }, [aggregatedMedia]);

  const filteredMedia = useMemo(() => {
    return aggregatedMedia.filter((item) => {
      if (categoryFilter !== "All" && item.sectionCategory !== categoryFilter) {
        return false;
      }
      if (yearFilter !== "All" && item.year !== yearFilter) return false;
      if (typeFilter !== "all" && item.type !== typeFilter) return false;
      return true;
    });
  }, [aggregatedMedia, categoryFilter, yearFilter, typeFilter]);

  const lightboxItems: LightboxItem[] = filteredMedia.map((m) => ({
    type: m.type,
    url: m.url,
    title: m.title,
    caption: `${m.sectionCategory}${m.caption ? ` · ${m.caption}` : ""} (${m.date})`,
    thumbnailUrl: m.thumbnailUrl,
  }));

  return (
    <section
      id="gallery"
      className="py-24 bg-deepblue-dark text-brandwhite relative overflow-hidden"
    >
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-techteal/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-techteal/10 border border-techteal/20 text-xs font-bold tracking-widest text-techteal uppercase mb-4">
            <Images className="w-3.5 h-3.5" />
            <span>Unified Media Gallery</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Visual Archive Across Career, Events, Projects &amp; Insights
          </h2>
          <p className="mt-4 text-secondarygrey text-sm sm:text-base leading-relaxed">
            Automatically curated and deduplicated photographs and videos synchronized directly from
            published entries across the platform. Videos play inline right inside this gallery.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-midnight/70 border border-white/10 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-secondarygrey/70 mr-1 inline-flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-techteal" />
              <span>Section:</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  categoryFilter === cat
                    ? "bg-techteal text-midnight"
                    : "bg-deepblue text-secondarygrey border border-white/10 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Media Type Toggle */}
            <div className="inline-flex p-1 rounded-xl bg-deepblue border border-white/10 gap-1 text-xs">
              {(["all", "photo", "video"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={`px-3 py-1 rounded-lg capitalize font-semibold transition-colors ${
                    typeFilter === t
                      ? "bg-ocean text-white"
                      : "text-secondarygrey hover:text-white"
                  }`}
                >
                  {t === "all" ? "All Media" : t === "photo" ? "Photos" : "Videos"}
                </button>
              ))}
            </div>

            {/* Year Selector */}
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              aria-label="Filter gallery by year"
              className="px-3 py-2 rounded-xl bg-deepblue border border-white/10 text-xs text-white focus:outline-none focus:border-techteal"
            >
              {years.map((yr) => (
                <option key={yr} value={yr} className="bg-midnight text-white">
                  {yr === "All" ? "All Years" : yr}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredMedia.length === 0 ? (
          <div className="p-12 rounded-2xl bg-deepblue border border-white/10 text-center text-sm text-secondarygrey">
            No published media matches the active filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredMedia.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setLightboxIndex(idx)}
                className="group relative rounded-2xl overflow-hidden bg-deepblue border border-white/10 hover:border-techteal/50 shadow-card-dark cursor-pointer transition-all duration-300"
              >
                <div className="relative h-56 w-full bg-midnight overflow-hidden">
                  {item.type === "video" ? (
                    item.thumbnailUrl ? (
                      <div className="relative w-full h-full">
                        <img
                          src={item.thumbnailUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-midnight/30 flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-techteal/95 text-midnight flex items-center justify-center shadow-glow-teal group-hover:scale-110 transition-transform">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-midnight to-deepblue text-techteal gap-2">
                        <div className="w-12 h-12 rounded-full bg-techteal/15 border border-techteal/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="w-6 h-6 fill-current" />
                        </div>
                        <span className="text-xs font-semibold text-white">
                          Play Video
                        </span>
                      </div>
                    )
                  ) : (
                    <img
                      src={item.url}
                      alt={item.caption || item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-transparent opacity-80 pointer-events-none" />

                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-midnight/85 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-techteal">
                    {item.sectionCategory}
                  </span>

                  <span className="absolute top-3 right-3 p-1.5 rounded-lg bg-midnight/85 border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.type === "video" ? (
                      <Video className="w-3.5 h-3.5 text-gold" />
                    ) : (
                      <Expand className="w-3.5 h-3.5 text-techteal" />
                    )}
                  </span>

                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="text-xs font-display font-bold text-white line-clamp-1">
                      {item.title}
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-secondarygrey mt-0.5">
                      <span className="truncate">{item.caption || item.sectionCategory}</span>
                      <span className="font-mono text-[10px] text-techteal shrink-0 ml-2">
                        {item.year}
                      </span>
                    </div>
                  </div>
                </div>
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
