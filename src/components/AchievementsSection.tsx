"use client";

import React, { useState } from "react";
import {
  Trophy,
  Award,
  BookOpen,
  FileText,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  ShieldAlert,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";

interface AchievementsSectionProps {
  onOpenAudit?: () => void;
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({ onOpenAudit }) => {
  const [activeTab, setActiveTab] = useState<"milestones" | "patents" | "sports">("milestones");

  return (
    <section id="achievements" className="py-24 bg-midnight text-brandwhite relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-xs font-bold tracking-widest text-gold uppercase mb-4">
            Milestones &amp; Contributions
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Verified Achievements &amp; Research Records
          </h2>
          <p className="mt-4 text-secondarygrey text-sm sm:text-base leading-relaxed">
            Distinguished milestones across regulatory certifications, academic distinction, 
            Industry 4.0 capability development, and collegiate honors.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-xl bg-deepblue border border-white/10 gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("milestones")}
              className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === "milestones"
                  ? "bg-gradient-to-r from-ocean to-techteal text-midnight shadow-glow-teal"
                  : "text-secondarygrey hover:text-white"
              }`}
            >
              Recognized Milestones
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("patents")}
              className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === "patents"
                  ? "bg-gradient-to-r from-ocean to-techteal text-midnight shadow-glow-teal"
                  : "text-secondarygrey hover:text-white"
              }`}
            >
              Patents &amp; Publications
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("sports")}
              className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === "sports"
                  ? "bg-gradient-to-r from-ocean to-techteal text-midnight shadow-glow-teal"
                  : "text-secondarygrey hover:text-white"
              }`}
            >
              Capability &amp; Interests
            </button>
          </div>
        </div>

        {/* Tab 1: Recognized Milestones Grid */}
        {activeTab === "milestones" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
            {PROFILE_DATA.achievementsFramework.verifiedRecords.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-deepblue border border-white/10 shadow-card-dark hover:border-gold/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold/10 text-gold border border-gold/30">
                      {item.category}
                    </span>
                    <span className="font-mono text-xs text-secondarygrey/60 font-semibold">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white mb-1">
                    {item.title}
                  </h3>
                  <div className="text-xs text-techteal font-medium mb-3">
                    {item.subtitle}
                  </div>
                  <p className="text-xs text-secondarygrey leading-relaxed">
                    {item.details}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-secondarygrey/60">
                  <CheckCircle2 className="w-3.5 h-3.5 text-techteal" />
                  <span>Verified Professional Milestone</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Patents & Publications (Editorial Structure & Verification Callout) */}
        {activeTab === "patents" && (
          <div className="max-w-4xl mx-auto rounded-2xl bg-deepblue border border-white/10 p-8 sm:p-10 space-y-8 animate-in fade-in duration-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  Patents &amp; Academic Publications Architecture
                </h3>
                <p className="text-xs sm:text-sm text-secondarygrey mt-1 leading-relaxed">
                  {PROFILE_DATA.patentsAndPublications.statusNotice}
                </p>
              </div>
            </div>

            {/* Structured Schema Ready for Verified Entries */}
            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-secondarygrey">
                Pending Verification Checklist:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROFILE_DATA.patentsAndPublications.pendingFields.map((field, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-midnight/80 border border-white/5 flex items-center justify-between text-xs"
                  >
                    <span className="text-brandwhite font-medium">{field}</span>
                    <span className="text-gold font-mono text-[10px] uppercase tracking-wider">
                      Pending Sign-off
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-midnight/90 border border-gold/30 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs text-gold">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>
                  No synthetic patent numbers or fabricated publications are displayed.
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenAudit}
                className="text-xs text-techteal underline shrink-0 hover:text-white"
              >
                View Audit Entry
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Capability Development (Maxbyte Industry 4.0) & Personal Sports */}
        {activeTab === "sports" && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-200">
            
            {/* Capability Development: Maxbyte Technologies */}
            <div className="p-8 rounded-2xl bg-deepblue border border-white/10 shadow-card-dark flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-ocean/20 text-ocean-light border border-ocean/40 mb-4">
                  Capability Journey
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-2">
                  Industry 4.0 Championship Program
                </h3>
                <div className="text-xs text-techteal font-medium mb-3">
                  Maxbyte Technologies — Global Industry 4.0 Solutions
                </div>
                <p className="text-xs text-secondarygrey leading-relaxed">
                  A comprehensive, project-based capability development journey focused on smart 
                  manufacturing frameworks, IIoT architecture, predictive maintenance, and 
                  digital twin implementation across industrial operations.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 text-[11px] text-secondarygrey/60 font-mono">
                Learning &amp; Capability Development
              </div>
            </div>

            {/* Collegiate Sports & Allrounder */}
            <div className="p-8 rounded-2xl bg-deepblue border border-white/10 shadow-card-dark flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold/10 text-gold border border-gold/30 mb-4">
                  Collegiate Recognition
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-2">
                  Best Allrounder of College &amp; Athletics
                </h3>
                <div className="text-xs text-gold font-medium mb-3">
                  National Institute of Technology, Patna
                </div>
                <p className="text-xs text-secondarygrey leading-relaxed">
                  Honored as the Best Allrounder of the institution while concurrently graduating 
                  as the College Topper with First Class Distinction in Mechanical Engineering. 
                  Active participant in competitive outdoor athletic sports and student leadership.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 text-[11px] text-secondarygrey/60 font-mono">
                Academic &amp; Athletic Distinction
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
