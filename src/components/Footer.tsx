"use client";

import React from "react";
import Link from "next/link";
import {
  Linkedin,
  Youtube,
  Twitter,
  Instagram,
  Facebook,
  MessageCircle,
  ArrowUp,
  Settings,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
    PROFILE_DATA.socialLinks.whatsappNumber;
  const prefilledMessage = encodeURIComponent(
    "Hello Rabindra, I visited your website and would like to connect with you regarding a professional discussion."
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${prefilledMessage}`;

  return (
    <footer className="bg-midnight-deep text-secondarygrey border-t border-white/10 relative overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-ocean via-techteal to-violet" />

      <div className="w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/5">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-ocean to-techteal flex items-center justify-center font-display font-bold text-white shadow-glow-teal">
                {PROFILE_DATA.brand.initials}
              </div>
              <div>
                <span className="block font-display font-bold text-lg text-white tracking-wider uppercase">
                  {PROFILE_DATA.brand.fullName}
                </span>
                <span className="block text-xs text-techteal font-medium">
                  Chief Technology Officer · Indian Register of Shipping
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-secondarygrey leading-relaxed max-w-md">
              &quot;{PROFILE_DATA.brand.mainHeadline}&quot;
            </p>

            <p className="text-xs text-secondarygrey/75 leading-relaxed max-w-md">
              Over three decades leading maritime digitalization, automotive engineering, product
              development, and enterprise transformation across Indian Register of Shipping, CEMS,
              Tata Technologies, and Tata Motors.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={PROFILE_DATA.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#0077B5] hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={PROFILE_DATA.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>

              <a
                href={PROFILE_DATA.socialLinks.xTwitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-sky-500 hover:text-white flex items-center justify-center transition-colors"
                aria-label="X Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>

              <a
                href={PROFILE_DATA.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-pink-600 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={PROFILE_DATA.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Career & Expertise Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
              Career &amp; Expertise
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/#about" className="hover:text-techteal transition-colors">
                  About Rabindra Sah
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-techteal transition-colors">
                  Professional Experience
                </Link>
              </li>
              <li>
                <Link href="/#education" className="hover:text-techteal transition-colors">
                  Academic Education
                </Link>
              </li>
              <li>
                <Link href="/#roles" className="hover:text-techteal transition-colors">
                  Roles &amp; Affiliations
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="hover:text-techteal transition-colors">
                  Unreal AV Simulation Project
                </Link>
              </li>
              <li>
                <Link href="/#expertise" className="hover:text-techteal transition-colors">
                  Technology Competencies
                </Link>
              </li>
              <li>
                <Link href="/#certifications" className="hover:text-techteal transition-colors">
                  DGCA Remote Pilot Licence
                </Link>
              </li>
            </ul>
          </div>

          {/* Engagements, Insights & Direct Connect */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
              Engagements, Media &amp; Connect
            </h4>
            <ul className="grid grid-cols-2 gap-2.5 text-xs pb-3">
              <li>
                <Link href="/#events" className="hover:text-techteal transition-colors">
                  Events &amp; Speaking
                </Link>
              </li>
              <li>
                <Link href="/#achievements" className="hover:text-techteal transition-colors">
                  Achievements
                </Link>
              </li>
              <li>
                <Link href="/#sports" className="hover:text-techteal transition-colors">
                  Games &amp; Sports
                </Link>
              </li>
              <li>
                <Link href="/#insights" className="hover:text-techteal transition-colors">
                  Blogs, Articles &amp; News
                </Link>
              </li>
              <li>
                <Link href="/#videos" className="hover:text-techteal transition-colors">
                  Video Showcase
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="hover:text-techteal transition-colors">
                  Unified Media Gallery
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-techteal transition-colors">
                  Schedule a Meeting
                </Link>
              </li>
            </ul>

            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Direct WhatsApp: +91 74881 73678</span>
              </a>

              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-ocean to-techteal text-midnight font-bold text-xs uppercase tracking-wider w-fit shadow-glow-teal hover:opacity-95"
              >
                <span>Let&apos;s Connect &amp; Schedule</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondarygrey/60">
          <div>
            Copyright © {new Date().getFullYear()} {PROFILE_DATA.brand.fullName}. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-secondarygrey/70 hover:text-techteal transition-colors"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Content Manager</span>
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
