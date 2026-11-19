"use client";

import React from "react";
import Link from "next/link";
import {
  Linkedin,
  ExternalLink,
  MessageSquare,
  Share2,
  ThumbsUp,
  Clock,
  Sparkles,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";

export const LinkedInSection: React.FC = () => {
  return (
    <section id="insights" className="py-24 bg-midnight-deep text-brandwhite relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-ocean/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0077B5]/10 border border-[#0077B5]/30 text-xs font-bold tracking-widest text-[#0077B5] uppercase mb-4">
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn Professional Insights</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Curated Perspectives &amp; Technology Discourse
            </h2>
            <p className="mt-3 text-secondarygrey text-sm sm:text-base max-w-2xl leading-relaxed">
              Synthesizing three decades of practical execution across autonomous vehicle simulation, 
              digital manufacturing, and Industry 4.0 transformation.
            </p>
          </div>

          <a
            href={PROFILE_DATA.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shrink-0 focus:outline-none"
          >
            <Linkedin className="w-4 h-4 fill-current" />
            <span>Connect on LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Curated Insights / Posts Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROFILE_DATA.curatedInsights.map((post) => (
            <div
              key={post.id}
              className="rounded-2xl bg-deepblue border border-white/10 p-6 sm:p-7 shadow-card-dark hover:border-[#0077B5]/50 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Meta Top: Category & Read Time */}
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-ocean/20 text-ocean-light border border-ocean/30">
                    {post.category}
                  </span>
                  <span className="text-secondarygrey/60 flex items-center gap-1 font-mono text-[11px]">
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-lg text-white group-hover:text-techteal transition-colors mb-3 leading-snug">
                  {post.title}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-secondarygrey leading-relaxed">
                  {post.summary}
                </p>
              </div>

              {/* Bottom Actions & Link */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[11px] text-secondarygrey/70 font-medium">
                  {post.date}
                </span>

                <a
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-techteal hover:text-white transition-colors"
                >
                  <span>Read on LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Direct Thought Exchange Callout */}
        <div className="mt-12 p-6 rounded-2xl bg-midnight/70 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondarygrey">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0077B5] animate-ping" />
            <span>
              Follow Rabindra Sah for regular analyses on autonomous driving, simulation architectures, and engineering transformation.
            </span>
          </div>

          <a
            href={PROFILE_DATA.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-techteal font-semibold hover:underline shrink-0"
          >
            linkedin.com/in/rabindra-sah
          </a>
        </div>

      </div>
    </section>
  );
};
