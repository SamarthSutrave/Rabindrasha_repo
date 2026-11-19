"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Car,
  Cpu,
  Layers,
  Sparkles,
  AlertCircle,
  ExternalLink,
  CheckCircle2,
  Sliders,
  Eye,
  ShieldAlert,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";

interface ProjectShowcaseProps {
  onOpenAudit?: () => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ onOpenAudit }) => {
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "simulation">("overview");
  const project = PROFILE_DATA.projects[0];

  return (
    <section id="projects" className="py-24 bg-midnight-deep text-brandwhite relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-techteal/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-violet/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-techteal/10 border border-techteal/20 text-xs font-bold tracking-widest text-techteal uppercase mb-4">
            Featured Engineering Project
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Virtual Simulation for Autonomous Mobility
          </h2>
          <p className="mt-4 text-secondarygrey text-sm sm:text-base leading-relaxed">
            High-fidelity simulation model for Self-Driving Cars and Robot Taxis architected on the 
            EPIC Games Unreal Engine platform at Tata Technologies.
          </p>
        </div>

        {/* Featured Project Showcase Container */}
        <div className="rounded-3xl bg-deepblue border border-white/10 shadow-card-dark overflow-hidden">
          
          {/* Top Bar: Title, Org, Status Badge */}
          <div className="p-6 sm:p-8 border-b border-white/10 bg-midnight/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-techteal">
                  Associated with {project.organization}
                </span>
                <span className="text-white/20">•</span>
                <span className="text-xs text-secondarygrey">{project.period}</span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-ocean/20 text-ocean-light border border-ocean/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-techteal animate-pulse" />
                  <span>{project.status}</span>
                </span>
              </div>

              <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-tight">
                {project.title}
              </h3>
            </div>

            {/* Verification Button */}
            <button
              type="button"
              onClick={onOpenAudit}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-gold hover:text-white hover:border-gold/50 transition-colors shrink-0"
            >
              <AlertCircle className="w-4 h-4 text-gold" />
              <span>Project Audit Flag</span>
            </button>
          </div>

          {/* Project Body: 2 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10">
            
            {/* Left: Simulation Visuals / Media */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="relative rounded-2xl overflow-hidden bg-midnight border border-white/10 h-64 sm:h-80 group">
                <Image
                  src={project.imageUrl || "https://rabindrasah.com/wp-content/uploads/2026/03/arc-photo-1.jpg"}
                  alt="Unreal Engine Autonomous Vehicle Simulation Environment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/30 to-transparent" />
                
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
              
              {/* Tab Navigation */}
              <div className="flex border-b border-white/10 gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("overview")}
                  className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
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
                  className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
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
                  className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
                    activeTab === "simulation"
                      ? "border-techteal text-techteal"
                      : "border-transparent text-secondarygrey hover:text-white"
                  }`}
                >
                  Simulation Environment
                </button>
              </div>

              {/* Tab Content Panels */}
              <div className="min-h-[220px]">
                {activeTab === "overview" && (
                  <div className="space-y-4 animate-in fade-in duration-150">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-techteal mb-1">
                        Core Objective
                      </h4>
                      <p className="text-sm text-secondarygrey leading-relaxed">
                        {project.objective}
                      </p>
                    </div>

                    <div className="pt-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-techteal mb-1">
                        Autonomous Vehicle Context
                      </h4>
                      <p className="text-sm text-secondarygrey leading-relaxed">
                        Autonomous mobility demands millions of operational test miles across adversarial 
                        weather, optical occlusions, and sudden pedestrian events. By architecting this 
                        model on Unreal Engine, the system enables high-fidelity deterministic physics, 
                        rapid scenario variation, and zero-risk algorithm stress testing prior to physical 
                        proving ground deployment.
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
                      <p className="text-sm text-secondarygrey leading-relaxed">
                        {project.simulationEnvironment}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-midnight/70 border border-white/5 space-y-2 text-xs text-secondarygrey">
                      <div className="font-semibold text-white">Simulation Pipeline Characteristics:</div>
                      <div>• High-fidelity physics-based vehicle kinematics &amp; tire friction curves</div>
                      <div>• Synthetic sensor telemetry output (point clouds, depth buffers, camera feeds)</div>
                      <div>• Closed-loop integration with ADAS perception controllers</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Factual Disclaimer Notice Box */}
              <div className="p-4 rounded-xl bg-midnight/80 border border-gold/20 flex items-start gap-3 text-xs text-secondarygrey">
                <ShieldAlert className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <p>
                  <strong className="text-gold font-semibold">Verification Notice:</strong>{" "}
                  {project.verificationFlag}
                </p>
              </div>

            </div>
          </div>

          {/* Reusable Project Portfolio Expansion Notice */}
          <div className="px-6 py-4 bg-midnight/80 border-t border-white/10 flex items-center justify-between text-xs text-secondarygrey">
            <span>
              Project Portfolio System: Ready for future verified industrial engineering records.
            </span>
            <span className="text-techteal font-mono">1 / 1 Featured Projects</span>
          </div>

        </div>

      </div>
    </section>
  );
};
