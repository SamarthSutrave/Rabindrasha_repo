"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Car, CheckCircle2, Expand } from "lucide-react";
import { useCmsData } from "@/context/CmsContext";
import { sortLatestFirst } from "@/lib/dateUtils";
import { LightboxItem, MediaLightbox, MediaPreviewStrip } from "./MediaLightbox";

export const ProjectShowcase: React.FC = () => {
  const { cmsData } = useCmsData();
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "simulation">(
    "overview"
  );
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const projects = useMemo(
    () => sortLatestFirst(cmsData.projects, (p) => p.period),
    [cmsData.projects]
  );

  const project = projects[selectedIdx] || projects[0];
  if (!project) return null;

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  const projectMedia: LightboxItem[] = [
    ...(project.photos || []).map((p) => ({
      type: "photo" as const,
      url: p.url,
      title: project.title,
      caption: p.caption,
    })),
    ...(project.videos || []).map((v) => ({
      type: "video" as const,
      url: v.url,
      title: v.title || project.title,
      caption: "Project Video",
    })),
  ];

  return (
    <section
      id="projects"
      className="py-24 bg-midnight-deep text-brandwhite relative overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-techteal/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-violet/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-techteal/10 border border-techteal/20 text-xs font-bold tracking-widest text-techteal uppercase mb-4">
            Featured Engineering Projects
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Virtual Simulation for Autonomous Mobility &amp; Engineering Systems
          </h2>
          <p className="mt-4 text-secondarygrey text-sm sm:text-base leading-relaxed">
            High-fidelity simulation model for Self-Driving Cars and Robot Taxis architected on the
            EPIC Games Unreal Engine platform at Tata Technologies.
          </p>
        </div>

        {/* Selector pills when multiple projects exist */}
        {projects.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  idx === selectedIdx
                    ? "bg-techteal text-midnight border-techteal"
                    : "bg-deepblue border-white/10 text-secondarygrey hover:text-white"
                }`}
              >
                {p.title.slice(0, 48)}
                {p.title.length > 48 ? "..." : ""}
              </button>
            ))}
          </div>
        )}

        {/* Featured Project Showcase Container */}
        <div className="rounded-3xl bg-deepblue border border-white/10 shadow-card-dark overflow-hidden">
          {/* Top Bar */}
          <div className="p-6 sm:p-8 border-b border-white/10 bg-midnight/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-techteal">
                  Associated with {project.organization}
                </span>
                <span className="text-white/20">•</span>
                <span className="text-xs text-secondarygrey font-mono">
                  {project.period}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-ocean/20 text-ocean-light border border-ocean/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-techteal animate-pulse" />
                  <span>{project.status}</span>
                </span>
              </div>

              <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-tight">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Project Body: 2 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10">
            {/* Left: Simulation Visuals / Media */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div
                onClick={() =>
                  projectMedia.length > 0 && openLightbox(projectMedia, 0)
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) =>
                  e.key === "Enter" &&
                  projectMedia.length > 0 &&
                  openLightbox(projectMedia, 0)
                }
                className="relative rounded-2xl overflow-hidden bg-midnight border border-white/10 h-64 sm:h-80 group cursor-pointer"
              >
                <Image
                  src={
                    project.imageUrl ||
                    project.photos?.[0]?.url ||
                    "https://rabindrasah.com/wp-content/uploads/2026/03/arc-photo-1.jpg"
                  }
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/30 to-transparent" />

                <span className="absolute top-3 right-3 p-2 rounded-lg bg-midnight/80 border border-white/15 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4 text-techteal" />
                </span>

                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-midnight/80 backdrop-blur-md border border-white/10 text-xs">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-techteal" />
                    <span>Unreal Engine Simulation Testbed</span>
                  </div>
                  <div className="text-[11px] text-secondarygrey mt-0.5">
                    Virtual Autonomous Taxi &amp; Sensor Simulation Loop
                  </div>
                </div>
              </div>

              {(project.photos?.length || project.videos?.length) ? (
                <MediaPreviewStrip
                  photos={project.photos}
                  videos={project.videos}
                  title={project.title}
                  onSelectMedia={openLightbox}
                  compact
                />
              ) : null}

              {/* Technologies Applied */}
              <div className="p-5 rounded-2xl bg-midnight/40 border border-white/5">
                <div className="text-xs font-bold uppercase tracking-wider text-secondarygrey mb-3">
                  Simulation &amp; Engineering Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-deepblue-light border border-white/10 text-brandwhite"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Technical Deep-Dive & Target Functionalities */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="flex border-b border-white/10 gap-4 overflow-x-auto">
                <button
                  type="button"
                  onClick={() => setActiveTab("overview")}
                  className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === "overview"
                      ? "border-techteal text-techteal"
                      : "border-transparent text-secondarygrey hover:text-white"
                  }`}
                >
                  Project Overview &amp; Objective
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("architecture")}
                  className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === "architecture"
                      ? "border-techteal text-techteal"
                      : "border-transparent text-secondarygrey hover:text-white"
                  }`}
                >
                  Target Functionalities
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("simulation")}
                  className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === "simulation"
                      ? "border-techteal text-techteal"
                      : "border-transparent text-secondarygrey hover:text-white"
                  }`}
                >
                  Simulation Environment
                </button>
              </div>

              <div className="min-h-[240px]">
                {activeTab === "overview" && (
                  <div className="space-y-4 animate-in fade-in duration-150">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-techteal mb-1">
                        Core Objective
                      </h4>
                      <p className="text-sm sm:text-base text-secondarygrey leading-relaxed">
                        {project.objective}
                      </p>
                    </div>

                    <div className="pt-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-techteal mb-1">
                        Autonomous Vehicle Context
                      </h4>
                      <p className="text-sm sm:text-base text-secondarygrey leading-relaxed">
                        Autonomous mobility demands millions of operational test miles across
                        adversarial weather, optical occlusions, and sudden pedestrian events. By
                        architecting this model on Unreal Engine, the system enables high-fidelity
                        deterministic physics, rapid scenario variation, and zero-risk algorithm
                        validation prior to physical proving ground deployment.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "architecture" && (
                  <div className="space-y-3 animate-in fade-in duration-150">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-techteal mb-2">
                      Targeted Functional Modules (EPIC-Unreal Platform):
                    </h4>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-secondarygrey">
                      {project.keyHighlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-techteal shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === "simulation" && (
                  <div className="space-y-4 animate-in fade-in duration-150">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-techteal mb-1">
                        EPIC Games Unreal Engine Platform
                      </h4>
                      <p className="text-sm sm:text-base text-secondarygrey leading-relaxed">
                        {project.simulationEnvironment}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-midnight/70 border border-white/5 space-y-2 text-xs sm:text-sm text-secondarygrey">
                      <div className="font-semibold text-white">
                        Simulation Pipeline Characteristics:
                      </div>
                      <div>• Physics-based vehicle kinematics &amp; tire friction curves</div>
                      <div>
                        • Synthetic sensor telemetry output (point clouds, depth buffers, camera
                        feeds)
                      </div>
                      <div>• Closed-loop integration with ADAS perception controllers</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="px-4 py-3 rounded-xl bg-midnight/70 border border-white/10 flex items-center justify-between text-xs text-secondarygrey">
                <span>Engineering Project Portfolio</span>
                <span className="text-techteal font-mono">
                  {selectedIdx + 1} / {projects.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MediaLightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
};
