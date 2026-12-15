"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { CertificationSection } from "@/components/CertificationCard";
import { Footer } from "@/components/Footer";

export default function CertificationsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-midnight text-brandwhite">
      <Navbar />

      <main className="flex-1 pt-24">
        <div className="py-12 bg-gradient-to-b from-midnight-deep to-midnight border-b border-white/5">
          <div className="w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
            <span className="text-xs font-bold uppercase tracking-widest text-techteal">
              Aviation Licences
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white mt-2">
              Certifications &amp; Licences
            </h1>
            <p className="mt-4 text-secondarygrey text-base sm:text-lg max-w-3xl leading-relaxed">
              Certified Remote Pilot Licence by DGCA India for VLOS, Small &amp; Rotorcraft under
              RPAS/UAS.
            </p>
          </div>
        </div>

        <CertificationSection />
      </main>

      <Footer />
    </div>
  );
}
