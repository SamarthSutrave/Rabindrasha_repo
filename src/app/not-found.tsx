"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, Compass } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-midnight text-brandwhite">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-32 px-4">
        <div className="text-center max-w-lg mx-auto space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-techteal mx-auto shadow-glow-teal">
            <Compass className="w-10 h-10 animate-spin" style={{ animationDuration: "12s" }} />
          </div>

          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-techteal/10 text-techteal border border-techteal/20">
            Error 404 — Page Not Found
          </span>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            Navigational Coordinate Not Found
          </h1>

          <p className="text-sm text-secondarygrey leading-relaxed">
            The requested page or resource could not be located in this directory. 
            Please return to the main platform or explore the verified experience timeline.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-ocean to-techteal text-midnight font-bold text-xs uppercase tracking-wider shadow-glow-teal hover:opacity-95 transition-all"
            >
              <Home className="w-4 h-4" />
              <span>Return to Homepage</span>
            </Link>

            <Link
              href="/#experience"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-xs uppercase tracking-wider hover:bg-white/10 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>View Experience</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
