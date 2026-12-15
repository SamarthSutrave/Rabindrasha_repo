"use client";

import React, { useState } from "react";
import { Users, Share2, GraduationCap, Cpu, Quote } from "lucide-react";
import { AUTHENTIC_MEDIA, PROFILE_DATA } from "@/data/profileData";
import { LightboxItem, MediaLightbox, MediaPreviewStrip } from "./MediaLightbox";

const iconMap = {
  Users,
  Share2,
  GraduationCap,
  Cpu,
};

export const BrandPillars: React.FC = () => {
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  return (
    <section
      id="about"
      className="py-24 bg-lightbg text-midnight relative overflow-hidden"
    >
      {/* Subtle Top Wave/Curve Divider */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-techteal via-ocean to-violet" />

      <div className="w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight/5 border border-midnight/10 text-xs font-bold tracking-widest text-ocean uppercase mb-4">
            Personal Brand Philosophy
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-midnight tracking-tight">
            {PROFILE_DATA.brand.brandPillarsPhrase}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            A cohesive engineering mindset refined over three decades — transforming complex
            industrial challenges through collaborative execution, open knowledge sharing,
            continuous academic inquiry, and frontline leadership.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
          {PROFILE_DATA.pillars.map((pillar, idx) => {
            const IconComponent =
              iconMap[pillar.icon as keyof typeof iconMap] || Users;

            return (
              <div
                key={pillar.title}
                className="group relative flex flex-col justify-between p-7 xl:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white transition-transform group-hover:scale-110 duration-300"
                      style={{ backgroundColor: pillar.accent }}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-300 group-hover:text-slate-500 transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-midnight tracking-wide group-hover:text-ocean transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1 mb-4">
                    {pillar.tagline}
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex items-start gap-2 text-xs italic text-slate-500">
                  <Quote className="w-4 h-4 text-techteal shrink-0 mt-0.5" />
                  <p>&quot;{pillar.quote}&quot;</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Executive Narrative / Biographical Callout */}
        <div className="mt-16 rounded-2xl bg-midnight text-brandwhite p-8 sm:p-12 border border-white/10 shadow-card-dark relative overflow-hidden">
          <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-64 h-64 bg-ocean/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-techteal">
                Executive Biography
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mt-2 mb-4">
                Driving Maritime Digitalization &amp; Enterprise Engineering Transformation
              </h3>
              <p className="text-secondarygrey text-sm sm:text-base leading-relaxed">
                As <strong>Chief Technology Officer at the Indian Register of Shipping</strong> and member of the{" "}
                <strong>Advisory Board &amp; Management Team at CEMS</strong>, Rabindra Sah leads digital innovation
                for the maritime ecosystem. Building on <strong>27 years at Tata Technologies</strong> and early design
                leadership at <strong>Tata Motors</strong>, his work unites product lifecycle architecture, digital
                manufacturing, autonomous vehicle simulation, and computational intelligence.
              </p>

              <div className="mt-6">
                <MediaPreviewStrip
                  title="Rabindra Sah — Leadership & Engineering Highlights"
                  photos={[
                    {
                      url: AUTHENTIC_MEDIA.portraitSecondary,
                      caption: "Rabindra Sah — Engineering & Technology Leader",
                    },
                    {
                      url: AUTHENTIC_MEDIA.digitalManufacturing1,
                      caption: "Digital & Physical Manufacturing Transformation",
                    },
                    {
                      url: AUTHENTIC_MEDIA.engineeringCollaboration,
                      caption: "Global Cross-Functional Engineering Collaboration",
                    },
                  ]}
                  onSelectMedia={openLightbox}
                  compact
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3 sm:border-l sm:border-white/10 sm:pl-8">
              <div className="text-xs text-secondarygrey font-semibold uppercase tracking-wider">
                Core Executive Pillars:
              </div>
              <ul className="text-xs sm:text-sm space-y-2.5 text-brandwhite font-medium">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-techteal" />
                  <span>Maritime Industry Digitalization &amp; CTO Strategy</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-techteal" />
                  <span>Digital &amp; Physical Product Transformation</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-techteal" />
                  <span>Automotive &amp; Heavy Machinery Global Practice</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-techteal" />
                  <span>Autonomous Vehicle Simulation &amp; Computational AI</span>
                </li>
              </ul>
            </div>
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
