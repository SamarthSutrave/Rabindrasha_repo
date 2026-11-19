"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { BrandPillars } from "@/components/BrandPillars";
import { Footer } from "@/components/Footer";
import { VerificationNoticeModal } from "@/components/VerificationNoticeModal";

export default function AboutPage() {
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-midnight text-brandwhite">
      <Navbar onOpenAudit={() => setAuditModalOpen(true)} />
      
      <main className="flex-1 pt-24">
        <div className="py-12 bg-gradient-to-b from-midnight-deep to-midnight border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-bold uppercase tracking-widest text-techteal">
              Personal Brand &amp; Philosophy
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white mt-2">
              About Rabindra Sah
            </h1>
            <p className="mt-4 text-secondarygrey text-base sm:text-lg max-w-3xl leading-relaxed">
              Engineering leader with over 30 years across automotive design, manufacturing execution, 
              and digital transformation.
            </p>
          </div>
        </div>

        <BrandPillars />
      </main>

      <Footer onOpenAudit={() => setAuditModalOpen(true)} />
      <VerificationNoticeModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
      />
    </div>
  );
}
