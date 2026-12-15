"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { RolesAffiliationsSection } from "@/components/RolesAffiliationsSection";
import { Footer } from "@/components/Footer";

export default function RolesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-midnight text-brandwhite">
      <Navbar />

      <main className="flex-1 pt-24">
        <div className="py-12 bg-gradient-to-b from-midnight-deep to-midnight border-b border-white/5">
          <div className="w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
            <span className="text-xs font-bold uppercase tracking-widest text-techteal">
              Governance &amp; Advisory
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white mt-2">
              Professional Roles &amp; Affiliations
            </h1>
            <p className="mt-4 text-secondarygrey text-base sm:text-lg max-w-3xl leading-relaxed">
              Advisory boards, Professor of Practice (POP) appointments, academic affiliations,
              and executive industry positions.
            </p>
          </div>
        </div>

        <RolesAffiliationsSection />
      </main>

      <Footer />
    </div>
  );
}
