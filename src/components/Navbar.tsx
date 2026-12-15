"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";
import { useCmsData } from "@/context/CmsContext";
import { InsightCategory } from "@/lib/cmsTypes";

interface DropdownItem {
  label: string;
  href: string;
  insightCategory?: InsightCategory;
}

interface NavGroup {
  label: string;
  href?: string;
  children?: DropdownItem[];
}

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const navRef = useRef<HTMLDivElement>(null);
  const { setInsightFilter } = useCmsData();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const navItems: NavGroup[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    {
      label: "Career",
      children: [
        { label: "Professional Experience", href: "/#experience" },
        { label: "Education", href: "/#education" },
        { label: "Roles & Affiliations", href: "/#roles" },
      ],
    },
    {
      label: "Expertise",
      children: [
        { label: "Projects", href: "/#projects" },
        { label: "Technology Competencies", href: "/#expertise" },
        { label: "Certifications", href: "/#certifications" },
      ],
    },
    {
      label: "Engagements",
      children: [
        { label: "Events & Speaking", href: "/#events" },
        { label: "Achievements", href: "/#achievements" },
        { label: "Games & Sports", href: "/#sports" },
      ],
    },
    {
      label: "Insights",
      children: [
        { label: "Blogs", href: "/#insights", insightCategory: "Blog" },
        {
          label: "Articles & Publications",
          href: "/#insights",
          insightCategory: "Article",
        },
        { label: "News", href: "/#insights", insightCategory: "News" },
        {
          label: "LinkedIn Insights",
          href: "/#insights",
          insightCategory: "LinkedIn Insight",
        },
      ],
    },
    {
      label: "Gallery",
      children: [
        { label: "Video Showcase", href: "/#videos" },
        { label: "Unified Media Gallery", href: "/#gallery" },
      ],
    },
  ];

  const handleChildClick = (child: DropdownItem) => {
    if (child.insightCategory) {
      setInsightFilter(child.insightCategory);
    }
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const toggleMobileGroup = (label: string) => {
    setMobileExpanded((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-midnight/92 backdrop-blur-md border-b border-white/10 shadow-lg py-3"
            : "bg-midnight/40 backdrop-blur-sm py-4"
        }`}
      >
        <div className="w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo / Monogram */}
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none shrink-0"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-ocean to-techteal flex items-center justify-center font-display font-bold text-white shadow-glow-teal group-hover:scale-105 transition-transform duration-200">
                {PROFILE_DATA.brand.initials}
              </div>
              <div>
                <span className="block font-display font-bold text-sm sm:text-base tracking-wider text-brandwhite uppercase group-hover:text-techteal transition-colors leading-tight">
                  {PROFILE_DATA.brand.fullName}
                </span>
                <span className="block text-[10px] sm:text-[11px] font-medium tracking-widest text-secondarygrey/85 uppercase leading-tight">
                  CTO · Indian Register of Shipping
                </span>
              </div>
            </Link>

            {/* Compact Desktop Navigation Links with Dropdowns */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-medium tracking-wide">
              {navItems.map((item) =>
                item.children ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === item.label ? null : item.label
                        )
                      }
                      aria-expanded={openDropdown === item.label}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg transition-colors focus:outline-none ${
                        openDropdown === item.label
                          ? "text-techteal bg-white/10"
                          : "text-secondarygrey hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          openDropdown === item.label ? "rotate-180 text-techteal" : ""
                        }`}
                      />
                    </button>

                    {openDropdown === item.label && (
                      <div className="absolute left-0 top-full pt-2 w-56 z-50 animate-in fade-in duration-150">
                        <div className="rounded-xl bg-deepblue/95 backdrop-blur-xl border border-white/15 shadow-2xl p-1.5 flex flex-col gap-0.5">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              onClick={() => handleChildClick(child)}
                              className="px-3.5 py-2.5 rounded-lg text-xs text-secondarygrey hover:text-white hover:bg-techteal/15 hover:pl-4 transition-all flex items-center justify-between"
                            >
                              <span>{child.label}</span>
                              <span className="w-1.5 h-1.5 rounded-full bg-techteal/60 opacity-0 group-hover:opacity-100" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href || "/"}
                    onClick={() => setOpenDropdown(null)}
                    className="px-3 py-2 rounded-lg text-secondarygrey hover:text-white hover:bg-white/5 transition-colors focus:outline-none focus:text-techteal"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* Right CTA Button */}
            <div className="hidden lg:flex items-center shrink-0">
              <Link
                href="/#contact"
                className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-ocean via-techteal to-techteal text-midnight font-bold text-xs tracking-wider uppercase shadow-glow-teal hover:opacity-95 hover:shadow-lg transition-all focus:outline-none"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex items-center lg:hidden">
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
        <div className="fixed inset-0 z-40 bg-midnight/95 backdrop-blur-xl lg:hidden pt-24 px-5 pb-8 overflow-y-auto animate-in fade-in duration-200">
          <div className="flex flex-col gap-2 max-w-md mx-auto">
            <div className="pb-4 mb-2 border-b border-white/10">
              <div className="font-display font-bold text-lg text-white">
                {PROFILE_DATA.brand.fullName}
              </div>
              <p className="text-xs text-techteal font-medium mt-0.5">
                {PROFILE_DATA.brand.roleTitle}
              </p>
            </div>

            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="rounded-xl bg-white/5 border border-white/5 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleMobileGroup(item.label)}
                    className="w-full px-4 py-3 flex items-center justify-between text-sm font-semibold text-white hover:text-techteal"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded[item.label] ? "rotate-180 text-techteal" : ""
                      }`}
                    />
                  </button>
                  {mobileExpanded[item.label] && (
                    <div className="px-3 pb-3 flex flex-col gap-1 border-t border-white/5 pt-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => handleChildClick(child)}
                          className="px-3 py-2 rounded-lg text-xs text-secondarygrey hover:text-white hover:bg-white/10 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href || "/"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-techteal transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}

            <div className="pt-5 mt-3 border-t border-white/10">
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-ocean to-techteal text-midnight text-xs font-bold uppercase tracking-wider shadow-glow-teal"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
