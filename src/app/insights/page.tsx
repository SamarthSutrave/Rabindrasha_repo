"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { LinkedInSection } from "@/components/LinkedInFeed";
import { Footer } from "@/components/Footer";
import { VerificationNoticeModal } from "@/components/VerificationNoticeModal";

export default function InsightsPage() {
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-midnight text-brandwhite">
      <Navbar onOpenAudit={() => setAuditModalOpen(true)} />
      
      <main className="flex-1 pt-24">
        <div className="py-12 bg-gradient-to-b from-midnight-deep to-midnight border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0077B5]">
              Executive Insights
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white mt-2">
              Technology Perspectives
            </h1>
            <p className="mt-4 text-secondarygrey text-base sm:text-lg max-w-3xl leading-relaxed">
              Curated analyses on autonomous vehicle validation, digital twin architectures, and industrial scalability.
            </p>
          </div>
        </div>

        <LinkedInSection />
      </main>

      <Footer onOpenAudit={() => setAuditModalOpen(true)} />
      <VerificationNoticeModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
      />
    </div>
  );
}
