"use client";

import React from "react";
import { Users, Share2, GraduationCap, Cpu, Quote } from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";

const iconMap = {
  Users,
  Share2,
  GraduationCap,
  Cpu,
};

export const BrandPillars: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-lightbg text-midnight relative overflow-hidden">
      {/* Subtle Top Wave/Curve Divider */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-techteal via-ocean to-violet" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight/5 border border-midnight/10 text-xs font-bold tracking-widest text-ocean uppercase mb-4">
            Personal Brand Philosophy
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-midnight tracking-tight">
            {PROFILE_DATA.brand.brandPillarsPhrase}
          </h2>
          <p className="mt-4 text-secondarygrey-dark text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            A cohesive engineering mindset refined over three decades — transforming complex 
            industrial challenges through collaborative execution, open knowledge sharing, 
            continuous academic inquiry, and battle-tested field experience.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROFILE_DATA.pillars.map((pillar, idx) => {
            const IconComponent =
              iconMap[pillar.icon as keyof typeof iconMap] || Users;

            return (
              <div
                key={pillar.title}
                className="group relative flex flex-col justify-between p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Pillar Index & Top Accent */}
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

                  {/* Title & Tagline */}
                  <h3 className="font-display font-bold text-xl text-midnight tracking-wide group-hover:text-ocean transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1 mb-4">
                    {pillar.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                {/* Editorial Quote */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex items-start gap-2 text-xs italic text-slate-500">
                  <Quote className="w-4 h-4 text-techteal shrink-0 mt-0.5" />
                  <p>"{pillar.quote}"</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Executive Narrative / Biographical Callout */}
        <div className="mt-16 rounded-2xl bg-midnight text-brandwhite p-8 sm:p-12 border border-white/10 shadow-card-dark relative overflow-hidden">
          <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-64 h-64 bg-ocean/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8">
              <span className="text-xs font-bold uppercase tracking-widest text-techteal">
                Authentic Professional Biography
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mt-2 mb-4">
                From Conceptual Vehicle Design to Manufacturing Transformation
              </h3>
              <p className="text-secondarygrey text-sm sm:text-base leading-relaxed">
                Rabindra Sah has devoted more than 30 years to orchestrating solutions across 
                the automotive and industrial heavy machinery spectrum. Working across 
                <strong> Tata Technologies</strong> and <strong>Tata Motors</strong>, his career 
                bridges the physical intricacies of mechanical assembly lines with modern digital paradigms — 
                encompassing CAD/PLM, real-time autonomous vehicle simulation, and computational intelligence.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 sm:border-l sm:border-white/10 sm:pl-8">
              <div className="text-xs text-secondarygrey">Core Competencies:</div>
              <ul className="text-xs space-y-2 text-brandwhite font-medium">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-techteal" />
                  <span>Strategic Pre-Sales &amp; Enterprise Delivery</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-techteal" />
                  <span>Digital &amp; Physical Transformation</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-techteal" />
                  <span>Automotive &amp; Heavy Machinery Practice</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-techteal" />
                  <span>Autonomous Vehicle (AV) Simulation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
