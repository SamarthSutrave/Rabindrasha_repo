"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  MessageSquare,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";

interface NavbarProps {
  onOpenAudit?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAudit }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Education", href: "/#education" },
    { label: "Projects", href: "/#projects" },
    { label: "Expertise", href: "/#expertise" },
    { label: "Certifications", href: "/#certifications" },
    { label: "Achievements", href: "/#achievements" },
    { label: "Insights", href: "/#insights" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-midnight/90 backdrop-blur-md border-b border-white/10 shadow-lg py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo / Monogram */}
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-ocean to-techteal flex items-center justify-center font-display font-bold text-white shadow-glow-teal group-hover:scale-105 transition-transform duration-200">
                {PROFILE_DATA.brand.initials}
              </div>
              <div>
                <span className="block font-display font-bold text-base tracking-wider text-brandwhite uppercase group-hover:text-techteal transition-colors">
                  {PROFILE_DATA.brand.fullName}
                </span>
                <span className="block text-[11px] font-medium tracking-widest text-secondarygrey/80 uppercase">
                  Engineering Leader
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-1.5 lg:gap-3 text-xs tracking-wide font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-2.5 py-1.5 rounded-md text-secondarygrey hover:text-white hover:bg-white/5 transition-colors focus:outline-none focus:text-techteal"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Action Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Content Verification Pill */}
              <button
                type="button"
                onClick={onOpenAudit}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium bg-white/5 border border-white/10 text-secondarygrey hover:text-techteal hover:border-techteal/40 transition-all focus:outline-none"
                title="View factual verification status & client review items"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-techteal" />
                <span>Verification Audit</span>
              </button>

              {/* Let's Connect CTA */}
              <Link
                href="/#contact"
                className="relative inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-ocean via-techteal to-techteal text-midnight font-bold text-xs tracking-wider uppercase shadow-glow-teal hover:opacity-95 hover:shadow-lg transition-all focus:outline-none"
              >
                <span>Let's Connect</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex items-center gap-2 xl:hidden">
              <button
                type="button"
                onClick={onOpenAudit}
                className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-techteal focus:outline-none"
                aria-label="Verification Status"
                title="Audit Status"
              >
                <ShieldCheck className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-white/5 text-white hover:bg-white/10 focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-techteal" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-midnight/95 backdrop-blur-xl xl:hidden pt-24 px-6 pb-8 overflow-y-auto animate-in fade-in duration-200">
          <div className="flex flex-col gap-3 max-w-sm mx-auto">
            <div className="pb-4 mb-2 border-b border-white/10">
              <div className="font-display font-bold text-lg text-white">
                {PROFILE_DATA.brand.fullName}
              </div>
              <p className="text-xs text-secondarygrey">
                {PROFILE_DATA.brand.positioningStatement}
              </p>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-white/90 hover:bg-white/10 hover:text-techteal transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-6 mt-4 border-t border-white/10 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenAudit) onOpenAudit();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-techteal/30 bg-techteal/10 text-techteal text-xs font-semibold uppercase tracking-wider"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Open Verification Audit</span>
              </button>

              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-gradient-to-r from-ocean to-techteal text-midnight text-xs font-bold uppercase tracking-wider shadow-glow-teal"
              >
                <span>Let's Connect</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
