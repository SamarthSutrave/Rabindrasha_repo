"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Sparkles, Award, ShieldCheck } from "lucide-react";
import { Hero3DCanvas } from "./Hero3DCanvas";
import { PROFILE_DATA } from "@/data/profileData";

interface HeroProps {
  onOpenAudit?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAudit }) => {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-32 pb-12 overflow-hidden bg-gradient-to-b from-midnight-deep via-midnight to-deepblue">
      {/* 3D Interactive Three.js Background Canvas */}
      <Hero3DCanvas />

      {/* Subtle Background Glow Spheres */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-ocean/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-violet/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Executive Storytelling & CTAs */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            
            {/* Executive Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md w-fit shadow-sm">
              <span className="w-2 h-2 rounded-full bg-techteal animate-pulse" />
              <span className="text-[11px] font-semibold tracking-widest uppercase text-techteal">
                30+ Years Industry Leadership
              </span>
              <span className="text-white/20">|</span>
              <span className="text-[11px] font-medium text-secondarygrey hidden sm:inline">
                Tata Technologies &amp; Tata Motors
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl text-brandwhite tracking-tight leading-[1.12]">
              Engineering Ideas.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-techteal via-ocean-light to-violet-light">
                Enabling Innovation.
              </span>{" "}
              Shaping the Future.
            </h1>

            {/* Supporting Bio Introduction */}
            <p className="text-secondarygrey text-base sm:text-lg leading-relaxed max-w-2xl font-light">
              {PROFILE_DATA.brand.bioIntro}
            </p>

            {/* Positioning Statement Sub-badge */}
            <div className="flex flex-wrap items-center gap-3 text-xs tracking-wider font-semibold uppercase text-brandwhite/80 py-1">
              <span className="px-2.5 py-1 rounded bg-deepblue-light/50 border border-white/5">
                Engineering Experience
              </span>
              <span className="text-techteal">•</span>
              <span className="px-2.5 py-1 rounded bg-deepblue-light/50 border border-white/5">
                Digital Innovation
              </span>
              <span className="text-violet">•</span>
              <span className="px-2.5 py-1 rounded bg-deepblue-light/50 border border-white/5">
                Transformational Leadership
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Link
                href="#about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-ocean via-techteal to-techteal text-midnight font-bold text-xs tracking-wider uppercase shadow-glow-teal hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Explore My Journey</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#experience"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/15 text-white font-semibold text-xs tracking-wider uppercase hover:bg-white/10 hover:border-techteal/50 transition-all backdrop-blur-sm"
              >
                <span>View My Experience</span>
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-deepblue border border-ocean/30 text-secondarygrey font-medium text-xs tracking-wider uppercase hover:text-white hover:border-techteal transition-all"
              >
                <span>Let's Connect</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Genuine Executive Portrait with Technology Accents */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group max-w-sm sm:max-w-md w-full">
              {/* Outer Glow Halo */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-techteal via-ocean to-violet rounded-2xl blur-lg opacity-40 group-hover:opacity-75 transition-opacity duration-500" />

              {/* Main Card */}
              <div className="relative rounded-2xl overflow-hidden bg-deepblue border border-white/10 shadow-card-dark">
                {/* Genuine Photo of Rabindra */}
                <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-midnight">
                  <Image
                    src={PROFILE_DATA.brand.avatarUrl}
                    alt="Rabindra Sah - Engineering & Technology Leader"
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-top filter contrast-[1.05] brightness-95 group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  {/* Subtle dark gradient overlay at base */}
                  <div className="absolute inset-0 bg-gradient-to-t from-deepblue via-transparent to-transparent opacity-85" />
                </div>

                {/* Card Information Overlay */}
                <div className="p-5 bg-deepblue relative z-10 border-t border-white/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">
                        {PROFILE_DATA.brand.fullName}
                      </h3>
                      <p className="text-xs text-techteal font-medium mt-0.5">
                        Chief Engineer – Strategic Projects
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gold shadow-glow-gold">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>

                  <p className="text-xs text-secondarygrey mt-3 leading-relaxed">
                    Global Practice — Automotive &amp; Industrial Heavy Machinery. Driving
                    Digital &amp; Physical Transformation for global engineering enterprises.
                  </p>

                  {/* Verification Status Pill */}
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
                    <span className="text-secondarygrey/80">
                      Bengaluru, India
                    </span>
                    <button
                      type="button"
                      onClick={onOpenAudit}
                      className="inline-flex items-center gap-1 text-techteal hover:underline focus:outline-none"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verified Profile Data</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Animated Expertise Ticker */}
      <div className="relative z-10 mt-12 border-y border-white/10 bg-midnight-deep/75 backdrop-blur-md py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {/* Loop twice for seamless infinite marquee scroll */}
          {[...PROFILE_DATA.tickerItems, ...PROFILE_DATA.tickerItems].map(
            (item, index) => (
              <div
                key={`ticker-${index}`}
                className="flex items-center mx-6 text-xs sm:text-sm font-semibold tracking-wider text-secondarygrey/90 uppercase"
              >
                <span className="text-brandwhite hover:text-techteal transition-colors">
                  {item}
                </span>
                <span className="ml-8 text-techteal/50">•</span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
