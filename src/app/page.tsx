"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BrandPillars } from "@/components/BrandPillars";
import { Timeline } from "@/components/Timeline";
import { EducationSection } from "@/components/EducationCard";
import { RolesAffiliationsSection } from "@/components/RolesAffiliationsSection";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { TechnologyGrid } from "@/components/TechnologyGrid";
import { CertificationSection } from "@/components/CertificationCard";
import { EventsSection } from "@/components/EventsSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { GamesSportsSection } from "@/components/GamesSportsSection";
import { InsightsSection } from "@/components/InsightsSection";
import { VideoGallerySection } from "@/components/VideoGallerySection";
import { UnifiedGallerySection } from "@/components/UnifiedGallerySection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <BrandPillars />
        <Timeline />
        <EducationSection />
        <RolesAffiliationsSection />
        <ProjectShowcase />
        <TechnologyGrid />
        <CertificationSection />
        <EventsSection />
        <AchievementsSection />
        <GamesSportsSection />
        <InsightsSection />
        <VideoGallerySection />
        <UnifiedGallerySection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
