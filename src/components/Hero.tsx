"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, MapPin, Images } from "lucide-react";
import { Hero3DCanvas } from "./Hero3DCanvas";
import { PROFILE_DATA } from "@/data/profileData";
import { MediaLightbox, LightboxItem } from "./MediaLightbox";
import { useCmsData } from "@/context/CmsContext";

export const Hero: React.FC = () => {
  const { cmsData } = useCmsData();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const brand = {
    ...PROFILE_DATA.brand,
    ...(cmsData.brandOverrides || {}),
  };

  const heroPhotos: LightboxItem[] = [
    {
      type: "photo",
      url: PROFILE_DATA.brand.avatarUrl,
      title: "Rabindra Sah",
      caption: "Chief Technology Officer — Indian Register of Shipping",
    },
    {
      type: "photo",
      url: PROFILE_DATA.brand.heroPhotoUrl,
      title: "Rabindra Sah",
      caption: "Engineering & Technology Executive Portrait",
    },
  ];

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-28 sm:pt-32 pb-10 overflow-hidden bg-gradient-to-b from-midnight-deep via-midnight to-deepblue">
      {/* 3D Interactive Three.js Background Canvas */}
      <Hero3DCanvas />

      {/* Subtle Background Glow Spheres */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-ocean/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-violet/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Full-Width Hero Container (~95% viewport width) */}
      <div className="relative z-10 w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-center">
          {/* Left Column: Executive Storytelling & CTAs */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6 text-left">
            {/* Executive Badge */}
            <div className="inline-flex flex-wrap items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md w-fit shadow-sm">
              <span className="w-2 h-2 rounded-full bg-techteal animate-pulse" />
              <span className="text-[11px] font-semibold tracking-widest uppercase text-techteal">
                {brand.shortRole} · {brand.currentOrganization}
              </span>
              <span className="text-white/20 hidden sm:inline">|</span>
              <span className="text-[11px] font-medium text-secondarygrey hidden sm:inline">
                30+ Years Maritime, Automotive &amp; Digital Leadership
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl xl:text-6xl text-brandwhite tracking-tight leading-[1.1]">
              Engineering Ideas.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-techteal via-ocean-light to-violet-light">
                Enabling Innovation.
              </span>{" "}
              Shaping the Future.
            </h1>

            {/* Supporting Bio Introduction */}
            <p className="text-secondarygrey text-base sm:text-lg xl:text-xl leading-relaxed max-w-3xl font-light">
              {brand.bioIntro}
            </p>

            {/* Positioning Statement Sub-badge */}
            <div className="flex flex-wrap items-center gap-3 text-xs tracking-wider font-semibold uppercase text-brandwhite/85 py-1">
              <span className="px-3 py-1.5 rounded bg-deepblue-light/50 border border-white/5">
                Engineering Experience
              </span>
              <span className="text-techteal">•</span>
              <span className="px-3 py-1.5 rounded bg-deepblue-light/50 border border-white/5">
                Digital Innovation
              </span>
              <span className="text-violet">•</span>
              <span className="px-3 py-1.5 rounded bg-deepblue-light/50 border border-white/5">
                Transformational Leadership
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-ocean via-techteal to-techteal text-midnight font-bold text-xs tracking-wider uppercase shadow-glow-teal hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Explore My Journey</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#experience"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-semibold text-xs tracking-wider uppercase hover:bg-white/10 hover:border-techteal/50 transition-all backdrop-blur-sm"
              >
                <span>View My Experience</span>
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-deepblue border border-ocean/30 text-secondarygrey font-medium text-xs tracking-wider uppercase hover:text-white hover:border-techteal transition-all"
              >
                <span>Let&apos;s Connect</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Executive Portrait Card */}
          <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
            <div className="relative group max-w-md w-full">
              {/* Outer Glow Halo */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-techteal via-ocean to-violet rounded-2xl blur-lg opacity-40 group-hover:opacity-75 transition-opacity duration-500" />

              {/* Main Card */}
              <div className="relative rounded-2xl overflow-hidden bg-deepblue border border-white/10 shadow-card-dark">
                {/* Genuine Photo of Rabindra */}
                <div
                  onClick={() => setLightboxIndex(0)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && setLightboxIndex(0)}
                  className="relative h-80 sm:h-96 w-full overflow-hidden bg-midnight cursor-pointer"
                >
                  <Image
                    src={PROFILE_DATA.brand.avatarUrl}
                    alt="Rabindra Sah - Chief Technology Officer at Indian Register of Shipping"
                    fill
                    sizes="(max-width: 768px) 100vw, 460px"
                    className="object-cover object-top filter contrast-[1.05] brightness-95 group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deepblue via-transparent to-transparent opacity-85" />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-midnight/75 backdrop-blur-md border border-white/10 text-[10px] font-medium text-white flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Images className="w-3 h-3 text-techteal" />
                    <span>View Photos</span>
                  </span>
                </div>

                {/* Card Information Overlay */}
                <div className="p-6 bg-deepblue relative z-10 border-t border-white/5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">
                        {brand.fullName}
                      </h3>
                      <p className="text-xs text-techteal font-semibold mt-0.5">
                        {brand.shortRole}
                      </p>
                      <p className="text-[11px] text-secondarygrey mt-0.5">
                        {brand.currentOrganization}
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gold shadow-glow-gold shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>

                  <p className="text-xs text-secondarygrey mt-3 leading-relaxed">
                    {brand.cardSummary}
                  </p>

                  {/* Location & Gallery Action */}
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-secondarygrey/90">
                      <MapPin className="w-3.5 h-3.5 text-techteal" />
                      <span>{brand.currentLocation}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(0)}
                      className="inline-flex items-center gap-1 text-techteal hover:underline focus:outline-none font-medium"
                    >
                      <Images className="w-3.5 h-3.5" />
                      <span>Executive Photos</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Animated Expertise Ticker */}
      <div className="relative z-10 mt-10 border-y border-white/10 bg-midnight-deep/75 backdrop-blur-md py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee">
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

      <MediaLightbox
        items={heroPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
};
