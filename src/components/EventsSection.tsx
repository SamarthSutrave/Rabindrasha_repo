"use client";

import React, { useMemo, useState } from "react";
import {
  Calendar,
  MapPin,
  Mic,
  Building2,
  X,
  CheckCircle2,
  Images,
  Video,
  ArrowUpRight,
} from "lucide-react";
import { useCmsData } from "@/context/CmsContext";
import { EventItem } from "@/lib/cmsTypes";
import { sortLatestFirst } from "@/lib/dateUtils";
import { LightboxItem, MediaLightbox, MediaPreviewStrip } from "./MediaLightbox";

export const EventsSection: React.FC = () => {
  const { cmsData } = useCmsData();
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const sortedEvents = useMemo(
    () => sortLatestFirst(cmsData.events, (e) => e.date),
    [cmsData.events]
  );

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  return (
    <section
      id="events"
      className="py-24 bg-midnight text-brandwhite relative overflow-hidden"
    >
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-ocean/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-violet/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-techteal/10 border border-techteal/20 text-xs font-bold tracking-widest text-techteal uppercase mb-4">
            <Mic className="w-3.5 h-3.5" />
            <span>Events &amp; Speaking Engagements</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Conferences, Forums &amp; Industry Participation
          </h2>
          <p className="mt-4 text-secondarygrey text-sm sm:text-base leading-relaxed">
            Executive speaking engagements, advisory forums, technical conferences, and industry
            capability programs across maritime digitalization, automotive engineering, and Industry
            4.0.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
          {sortedEvents.map((evt) => {
            const cover = evt.photos?.[0]?.url;
            const photoCount = evt.photos?.length || 0;
            const videoCount = evt.videos?.length || 0;

            return (
              <article
                key={evt.id}
                className="rounded-2xl bg-deepblue border border-white/10 shadow-card-dark hover:border-techteal/45 transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Cover Photograph */}
                  {cover && (
                    <div
                      onClick={() => setSelectedEvent(evt)}
                      className="relative h-52 w-full overflow-hidden bg-midnight cursor-pointer"
                    >
                      <img
                        src={cover}
                        alt={evt.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-deepblue via-deepblue/20 to-transparent" />

                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-midnight/85 backdrop-blur-md border border-white/15 text-[11px] font-mono font-bold text-techteal flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        <span>{evt.date}</span>
                      </div>

                      {(photoCount > 0 || videoCount > 0) && (
                        <div className="absolute top-3 right-3 flex items-center gap-1.5">
                          {photoCount > 0 && (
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
                  )}

                  {/* Body */}
                  <div className="p-6 space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-ocean/20 text-ocean-light border border-ocean/30">
                      {evt.role}
                    </div>

                    <h3 className="font-display font-bold text-lg text-white group-hover:text-techteal transition-colors leading-snug">
                      {evt.title}
                    </h3>

                    <div className="space-y-1 text-xs text-secondarygrey/90">
                      <div className="flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-techteal shrink-0" />
                        <span className="truncate">{evt.organizer}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-ocean-light shrink-0" />
                        <span>{evt.location}</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-secondarygrey leading-relaxed line-clamp-3">
                      {evt.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-secondarygrey/70">
                    {evt.date}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(evt)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-techteal hover:text-white transition-colors"
                  >
                    <span>View Event Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Detailed Event Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[90vh] bg-deepblue rounded-3xl border border-white/15 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8 border-b border-white/10 bg-midnight/60 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-techteal/15 text-techteal border border-techteal/30">
                    {selectedEvent.role}
                  </span>
                  <span className="text-xs font-mono text-secondarygrey">
                    {selectedEvent.date}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                  {selectedEvent.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondarygrey mt-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-techteal" />
                    {selectedEvent.organizer}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-ocean-light" />
                    {selectedEvent.location}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 flex items-center justify-center text-secondarygrey hover:text-white shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <p className="text-sm text-brandwhite/90 leading-relaxed">
                {selectedEvent.shortDescription}
              </p>

              {selectedEvent.keyDetails && selectedEvent.keyDetails.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-techteal mb-3">
                    Key Event Details &amp; Highlights
                  </h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-secondarygrey">
                    {selectedEvent.keyDetails.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-techteal shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(selectedEvent.photos?.length || selectedEvent.videos?.length) ? (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-secondarygrey mb-3">
                    Event Photographs &amp; Videos
                  </h4>
                  <MediaPreviewStrip
                    photos={selectedEvent.photos}
                    videos={selectedEvent.videos}
                    title={selectedEvent.title}
                    onSelectMedia={openLightbox}
                  />
                </div>
              ) : null}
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
