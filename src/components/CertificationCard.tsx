"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Calendar, Eye, EyeOff, Plane, FileCheck } from "lucide-react";
import { useCmsData } from "@/context/CmsContext";
import { sortLatestFirst } from "@/lib/dateUtils";
import { LightboxItem, MediaLightbox, MediaPreviewStrip } from "./MediaLightbox";

export const CertificationSection: React.FC = () => {
  const { cmsData } = useCmsData();
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const certifications = useMemo(
    () => sortLatestFirst(cmsData.certifications, (c) => c.issueDate),
    [cmsData.certifications]
  );

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  return (
    <section
      id="certifications"
      className="py-24 bg-lightbg text-midnight relative overflow-hidden"
    >
      <div className="w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight/5 border border-midnight/10 text-xs font-bold tracking-widest text-ocean uppercase mb-4">
            Official Regulatory Licensing
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-midnight tracking-tight">
            Aviation &amp; Remote Pilot Certifications
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Remote Pilot Licence issued by the Directorate General of Civil Aviation (DGCA), India.
          </p>
        </div>

        {/* Certificate Cards */}
        <div className="max-w-5xl mx-auto space-y-8">
          {certifications.map((cert) => {
            const isRevealed = Boolean(revealedIds[cert.id]);
            const mediaItems: LightboxItem[] = [
              ...(cert.photos || []).map((p) => ({
                type: "photo" as const,
                url: p.url,
                title: cert.title,
                caption: p.caption,
              })),
              ...(cert.videos || []).map((v) => ({
                type: "video" as const,
                url: v.url,
                title: v.title || cert.title,
                caption: "Certification Video",
              })),
            ];

            return (
              <div
                key={cert.id}
                className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden"
              >
                <div className="p-8 sm:p-10">
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-6 pb-6 border-b border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-ocean to-techteal text-white flex items-center justify-center shadow-md shrink-0">
                        <Plane className="w-8 h-8" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-ocean">
                          DGCA Certified
                        </span>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-midnight leading-snug">
                          {cert.title}
                        </h3>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">
                          {cert.issuingBody}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Active Licence</span>
                    </div>
                  </div>

                  {/* Certificate Details */}
                  <div className="py-6 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                        <span className="text-slate-400 font-medium">Issue Date:</span>
                        <div className="font-semibold font-mono text-slate-800 text-sm flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-ocean" />
                          <span>{cert.issueDate}</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                        <span className="text-slate-400 font-medium">Validity:</span>
                        <div className="font-semibold text-slate-800 text-sm flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>{cert.expiration}</span>
                        </div>
                      </div>
                    </div>

                    {/* Approved Categories */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                        Approved Flight Categories:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {cert.categories.map((cat) => (
                          <span
                            key={cat}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-ocean/5 text-ocean border border-ocean/15"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Credential ID Privacy Guard */}
                    {cert.credentialId && (
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                            Official Credential ID
                          </div>
                          <div className="font-mono text-sm font-bold text-slate-800 mt-0.5">
                            {isRevealed ? (
                              <span className="text-ocean">{cert.credentialId}</span>
                            ) : (
                              <span className="text-slate-400 tracking-widest">
                                IG22••••••••••••••27
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedIds((prev) => ({
                                ...prev,
                                [cert.id]: !isRevealed,
                              }))
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                          >
                            {isRevealed ? (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Hide ID</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Show Credential ID</span>
                              </>
                            )}
                          </button>

                          {mediaItems.length > 0 && (
                            <button
                              type="button"
                              onClick={() => openLightbox(mediaItems, 0)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-midnight text-white text-xs font-medium hover:bg-ocean transition-colors"
                            >
                              <FileCheck className="w-3.5 h-3.5" />
                              <span>View Credential</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Supporting Photos & Videos */}
                    {mediaItems.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                          Credential &amp; Aviation Photographs:
                        </h4>
                        <MediaPreviewStrip
                          photos={cert.photos}
                          videos={cert.videos}
                          title={cert.title}
                          onSelectMedia={openLightbox}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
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
