"use client";

import React from "react";
import {
  Car,
  Factory,
  Boxes,
  Cpu,
  Info,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";

const iconMap = {
  Car,
  Factory,
  Boxes,
  Cpu,
};

export const TechnologyGrid: React.FC = () => {
  return (
    <section id="expertise" className="py-24 bg-midnight text-brandwhite relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-ocean/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-techteal/10 border border-techteal/20 text-xs font-bold tracking-widest text-techteal uppercase mb-4">
            Domain &amp; Technology Competencies
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Verified Engineering &amp; Digital Domains
          </h2>
          <p className="mt-4 text-secondarygrey text-sm sm:text-base leading-relaxed">
            Technical domains directly anchored in 30+ years of vehicle development, 
            manufacturing systems, academic postgraduate data science, and autonomous simulation.
          </p>
        </div>

        {/* 4 Core Technology Quadrants */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {PROFILE_DATA.domains.map((domain) => {
            const IconComponent =
              iconMap[domain.iconName as keyof typeof iconMap] || Cpu;

            return (
              <div
                key={domain.title}
                className="p-8 rounded-2xl bg-deepblue border border-white/10 shadow-card-dark hover:border-techteal/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform"
                      style={{ backgroundColor: domain.accentColor }}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-white group-hover:text-techteal transition-colors">
                      {domain.title}
                    </h3>
                  </div>

                  <p className="text-secondarygrey text-sm leading-relaxed mb-6">
                    {domain.description}
                  </p>

                  <div className="space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-secondarygrey/70">
                      Core Specialized Capabilities:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {domain.items.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-md text-xs font-medium bg-midnight/80 border border-white/10 text-brandwhite flex items-center gap-1.5"
                        >
                          <span
                            className="w-1 h-1 rounded-full"
                            style={{ backgroundColor: domain.accentColor }}
                          />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-secondarygrey/60">
                  <span className="flex items-center gap-1 text-techteal">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Professional Practice</span>
                  </span>
                  <span className="font-mono text-[10px]">Tier-1 Enterprise Delivery</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Institutional Context Panel: Automotive Research Centre (ARC) */}
        <div className="rounded-2xl bg-deepblue/60 border border-white/10 p-6 sm:p-8 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-ocean-light shrink-0">
              <Info className="w-6 h-6" />
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-ocean-light">
                  {PROFILE_DATA.institutionalContext.note}
                </span>
                <span className="text-white/20">•</span>
                <span className="text-xs text-secondarygrey">
                  {PROFILE_DATA.institutionalContext.name}
                </span>
              </div>

              <h4 className="font-display font-bold text-lg text-white">
                Institutional Research Center Overview
              </h4>

              <p className="text-xs sm:text-sm text-secondarygrey leading-relaxed">
                {PROFILE_DATA.institutionalContext.disclaimer}
              </p>

              <div className="pt-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-secondarygrey/70 mb-2">
                  Institutional Research Scope:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-secondarygrey">
                  {PROFILE_DATA.institutionalContext.areas.map((area, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-ocean-light mt-0.5">•</span>
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
