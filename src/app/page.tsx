"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BrandPillars } from "@/components/BrandPillars";
import { Timeline } from "@/components/Timeline";
import { EducationSection } from "@/components/EducationCard";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { TechnologyGrid } from "@/components/TechnologyGrid";
import { CertificationSection } from "@/components/CertificationCard";
import { AchievementsSection } from "@/components/AchievementsSection";
import { LinkedInSection } from "@/components/LinkedInFeed";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { VerificationNoticeModal } from "@/components/VerificationNoticeModal";

export default function HomePage() {
  const [auditModalOpen, setAuditModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Sticky Executive Navigation */}
      <Navbar onOpenAudit={() => setAuditModalOpen(true)} />

      <main className="flex-1">
        {/* Cinematic 3D Hero */}
        <Hero onOpenAudit={() => setAuditModalOpen(true)} />

        {/* 4 Pillars: Collaborate, Share, Learn, Experience & Authentic Bio */}
        <BrandPillars />

        {/* Critical Experience Timeline */}
        <Timeline onOpenAudit={() => setAuditModalOpen(true)} />

        {/* Distinctive Education History */}
        <EducationSection />

        {/* Featured Unreal AV Simulation Project Portfolio */}
        <ProjectShowcase onOpenAudit={() => setAuditModalOpen(true)} />

        {/* Domain & Technology Grid + Contextual ARC */}
        <TechnologyGrid />

        {/* Official DGCA Remote Pilot Certification */}
        <CertificationSection />

        {/* Achievements, Capabilities & Patent Framework */}
        <AchievementsSection onOpenAudit={() => setAuditModalOpen(true)} />

        {/* LinkedIn Curated Insights & Feed */}
        <LinkedInSection />

        {/* Contact & Consultation Scheduling */}
        <ContactSection />
      </main>

      {/* Executive Footer */}
      <Footer onOpenAudit={() => setAuditModalOpen(true)} />

      {/* Factual Integrity & Audit Verification Modal */}
      <VerificationNoticeModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
      />
    </div>
  );
}
