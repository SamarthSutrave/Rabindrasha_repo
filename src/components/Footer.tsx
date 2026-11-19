"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Linkedin,
  Youtube,
  Twitter,
  Instagram,
  Facebook,
  ShieldCheck,
  Send,
  MessageCircle,
  ArrowUp,
  CheckCircle2,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";

interface FooterProps {
  onOpenAudit?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAudit }) => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && /\S+@\S+\.\S+/.test(email)) {
      setSubscribed(true);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || PROFILE_DATA.socialLinks.whatsappNumber;
  const prefilledMessage = encodeURIComponent(
    "Hello Rabindra, I visited your website and would like to connect with you regarding a professional discussion."
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${prefilledMessage}`;

  return (
    <footer className="bg-midnight-deep text-secondarygrey border-t border-white/10 relative overflow-hidden">
      {/* Top Accent Strip */}
      <div className="h-1 w-full bg-gradient-to-r from-ocean via-techteal to-violet" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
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
                <span className="block text-xs text-secondarygrey/80">
                  Engineering &amp; Technology Leader
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-secondarygrey leading-relaxed max-w-sm">
              "{PROFILE_DATA.brand.mainHeadline}"
            </p>

            <p className="text-xs text-secondarygrey/70 leading-relaxed max-w-sm">
              30+ years advancing automotive architecture, digital manufacturing, 
              and autonomous vehicle simulation across Tata Technologies and Tata Motors.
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

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/#about" className="hover:text-techteal transition-colors">
                  About Rabindra
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-techteal transition-colors">
                  Professional Experience Timeline
                </Link>
              </li>
              <li>
                <Link href="/#education" className="hover:text-techteal transition-colors">
                  Academic Education
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="hover:text-techteal transition-colors">
                  Unreal AV Simulation Project
                </Link>
              </li>
              <li>
                <Link href="/#expertise" className="hover:text-techteal transition-colors">
                  Domain &amp; Technology Grid
                </Link>
              </li>
              <li>
                <Link href="/#certifications" className="hover:text-techteal transition-colors">
                  DGCA Remote Pilot Licence
                </Link>
              </li>
              <li>
                <Link href="/#achievements" className="hover:text-techteal transition-colors">
                  Verified Milestones &amp; Records
                </Link>
              </li>
              <li>
                <Link href="/#insights" className="hover:text-techteal transition-colors">
                  LinkedIn Professional Insights
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-techteal transition-colors">
                  Executive Contact &amp; Schedule
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / Direct Channels */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
              Subscribe for Updates
            </h4>
            <p className="text-xs text-secondarygrey/80 leading-relaxed">
              Receive notifications regarding newly published technical insights, 
              conference appearances, and research monographs.
            </p>

            {subscribed ? (
              <div className="p-3.5 rounded-xl bg-techteal/10 border border-techteal/30 text-xs text-techteal flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you. Your email has been subscribed for updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-midnight border border-white/10 text-xs text-white placeholder-secondarygrey/50 focus:outline-none focus:border-techteal"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-techteal text-midnight font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
                  >
                    Send
                  </button>
                </div>
              </form>
            )}

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Direct WhatsApp: +91 74881 73678</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Verification Status */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondarygrey/60">
          <div>
            Copyright © {new Date().getFullYear()} {PROFILE_DATA.brand.fullName}. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenAudit}
              className="inline-flex items-center gap-1.5 text-techteal hover:underline"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Content Verification Audit</span>
            </button>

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
