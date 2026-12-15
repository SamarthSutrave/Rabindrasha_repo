"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { InsightsSection } from "@/components/InsightsSection";
import { Footer } from "@/components/Footer";

export default function InsightsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-midnight text-brandwhite">
      <Navbar />

      <main className="flex-1 pt-24">
        <div className="py-12 bg-gradient-to-b from-midnight-deep to-midnight border-b border-white/5">
          <div className="w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
            <span className="text-xs font-bold uppercase tracking-widest text-techteal">
              Blogs, Articles, Publications &amp; News
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white mt-2">
              Insights &amp; Publications
            </h1>
            <p className="mt-4 text-secondarygrey text-base sm:text-lg max-w-3xl leading-relaxed">
              Technology perspectives across maritime digitalization, autonomous vehicle simulation,
              digital manufacturing, and executive news.
            </p>
          </div>
        </div>

        <InsightsSection />
      </main>

      <Footer />
    </div>
  );
}
