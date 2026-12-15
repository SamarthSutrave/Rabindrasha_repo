"use client";

import React, { useState, useEffect } from "react";
import {
  Send,
  MessageCircle,
  Calendar,
  CheckCircle2,
  Linkedin,
  AlertCircle,
  Loader2,
  Mail,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";
import { BookingScheduler } from "./BookingScheduler";

export const ContactSection: React.FC = () => {
  const [activeMode, setActiveMode] = useState<"enquiry" | "schedule">("enquiry");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    enquiryType: "Professional networking",
    message: "",
    website: "", // honeypot
  });

  const [loadedAt, setLoadedAt] = useState<number>(Date.now());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    setLoadedAt(Date.now());
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("bookingId") || params.get("tab") === "schedule") {
        setActiveMode("schedule");
      }
    }
  }, []);

  const enquiryOptions = [
    "Professional networking",
    "Maritime & technology advisory",
    "Speaking invitation",
    "Academic engagement",
    "Industry collaboration",
    "Other",
  ];

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Full name is required";
    if (!formData.email.trim()) {
      errs.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address";
    }
    if (!formData.message.trim() || formData.message.trim().length < 15) {
      errs.message = "Message must be at least 15 characters long";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          loadedAt,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setServerError(
          json.error ||
            "Unable to deliver your enquiry via email server right now."
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setServerError(
        "Network error reaching email delivery service. Please try again or reach out via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
    PROFILE_DATA.socialLinks.whatsappNumber;

  const prefilledMessage = encodeURIComponent(
    "Hello Rabindra, I visited your website and would like to connect with you regarding a professional discussion."
  );

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${prefilledMessage}`;

  return (
    <section
      id="contact"
      className="py-24 bg-midnight text-brandwhite relative overflow-hidden"
    >
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-techteal/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-ocean/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-techteal/10 border border-techteal/20 text-xs font-bold tracking-widest text-techteal uppercase mb-4">
            Let&apos;s Connect
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Initiate an Executive Dialogue or Book a Consultation
          </h2>
          <p className="mt-4 text-secondarygrey text-sm sm:text-base leading-relaxed">
            Connect regarding maritime digitalization, strategic technology advisory, keynote
            speaking invitations, academic partnerships, or book an open calendar slot directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* Left Column: Direct Communication Channels */}
          <div className="lg:col-span-4 space-y-6">
            {/* WhatsApp Direct Connect Card */}
            <div className="p-7 rounded-2xl bg-deepblue border border-white/10 shadow-card-dark relative overflow-hidden group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white">
                    Instant WhatsApp Connect
                  </h3>
                  <div className="text-xs text-emerald-400 font-medium">
                    Direct Communication Line
                  </div>
                </div>
              </div>

              <p className="text-xs text-secondarygrey leading-relaxed mb-6">
                Reach out directly on WhatsApp (+91 74881 73678) with a pre-filled professional
                introduction.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md focus:outline-none"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Open WhatsApp Dialogue</span>
              </a>
            </div>

            {/* Schedule a Meeting Card */}
            <div className="p-7 rounded-2xl bg-deepblue border border-white/10 shadow-card-dark flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-ocean/20 border border-ocean/30 text-ocean-light flex items-center justify-center shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">
                      Schedule a Meeting
                    </h3>
                    <div className="text-xs text-techteal font-medium">
                      Live Calendar Availability
                    </div>
                  </div>
                </div>

                <p className="text-xs text-secondarygrey leading-relaxed mb-6">
                  Select an open calendar slot in your local time zone with automatic double-booking
                  protection and calendar invite confirmation.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveMode("schedule")}
                className={`inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border ${
                  activeMode === "schedule"
                    ? "bg-techteal text-midnight border-techteal shadow-glow-teal"
                    : "bg-white/5 hover:bg-white/10 border-white/10 text-white"
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Open Calendar Booking</span>
              </button>
            </div>

            {/* Professional Networks */}
            <div className="p-6 rounded-2xl bg-deepblue/60 border border-white/10 space-y-3 text-xs">
              <div className="font-bold text-white uppercase tracking-wider">
                Professional Networks:
              </div>
              <div className="flex flex-col gap-2 text-secondarygrey">
                <a
                  href={PROFILE_DATA.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between hover:text-techteal transition-colors py-1.5 border-b border-white/5"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-[#0077B5]" />
                    <span>LinkedIn Profile</span>
                  </span>
                  <span className="text-[11px] font-mono">/in/rabindra-sah</span>
                </a>

                <a
                  href={PROFILE_DATA.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between hover:text-techteal transition-colors py-1.5"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-red-500 font-bold">▶</span>
                    <span>YouTube Channel</span>
                  </span>
                  <span className="text-[11px] font-mono">@rsah9118</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Enquiry Form OR Calendar Scheduler */}
          <div className="lg:col-span-8">
            <div className="p-6 sm:p-10 rounded-3xl bg-deepblue border border-white/10 shadow-card-dark">
              {/* Top Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
                <div className="inline-flex p-1 rounded-xl bg-midnight border border-white/10 gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveMode("enquiry")}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                      activeMode === "enquiry"
                        ? "bg-gradient-to-r from-ocean to-techteal text-midnight shadow-glow-teal"
                        : "text-secondarygrey hover:text-white"
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send Enquiry</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMode("schedule")}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                      activeMode === "schedule"
                        ? "bg-gradient-to-r from-ocean to-techteal text-midnight shadow-glow-teal"
                        : "text-secondarygrey hover:text-white"
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Schedule a Meeting</span>
                  </button>
                </div>

                <span className="text-xs text-secondarygrey">
                  {activeMode === "enquiry"
                    ? "Direct server-side email delivery"
                    : "Real-time slot reservation"}
                </span>
              </div>

              {activeMode === "schedule" ? (
                <BookingScheduler />
              ) : (
                <>
                  <div className="mb-6">
                    <h3 className="font-display font-bold text-2xl text-white">
                      Send a Formal Professional Enquiry
                    </h3>
                    <p className="text-xs sm:text-sm text-secondarygrey mt-1">
                      Messages are validated and delivered directly to Rabindra Sah&apos;s inbox.
                    </p>
                  </div>

                  {submitted ? (
                    <div className="p-8 rounded-2xl bg-midnight/90 border border-techteal/30 text-center space-y-4 animate-in fade-in duration-300">
                      <div className="w-14 h-14 rounded-full bg-techteal/20 text-techteal flex items-center justify-center mx-auto shadow-glow-teal">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h4 className="font-display font-bold text-xl text-white">
                        Enquiry Delivered — Thank You, {formData.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-secondarygrey max-w-md mx-auto leading-relaxed">
                        Your message regarding <strong>{formData.enquiryType}</strong> has been
                        sent successfully. A reply will be directed to{" "}
                        <strong>{formData.email}</strong>.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setLoadedAt(Date.now());
                          setFormData({
                            name: "",
                            email: "",
                            organization: "",
                            enquiryType: "Professional networking",
                            message: "",
                            website: "",
                          });
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 text-xs font-semibold text-white hover:bg-white/15 transition-all mt-4"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                      {/* Spam protection honeypot */}
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website}
                        onChange={(e) =>
                          setFormData({ ...formData, website: e.target.value })
                        }
                        className="hidden"
                        aria-hidden="true"
                      />

                      {/* Name & Email Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="Your full name"
                            className={`w-full px-4 py-3 rounded-xl bg-midnight/80 border text-sm text-white placeholder-secondarygrey/40 focus:outline-none focus:ring-2 focus:ring-techteal/50 transition-all ${
                              errors.name ? "border-rose-500" : "border-white/10"
                            }`}
                          />
                          {errors.name && (
                            <p className="text-[11px] text-rose-400 mt-1">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-2">
                            Business Email *
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            placeholder="name@organization.com"
                            className={`w-full px-4 py-3 rounded-xl bg-midnight/80 border text-sm text-white placeholder-secondarygrey/40 focus:outline-none focus:ring-2 focus:ring-techteal/50 transition-all ${
                              errors.email ? "border-rose-500" : "border-white/10"
                            }`}
                          />
                          {errors.email && (
                            <p className="text-[11px] text-rose-400 mt-1">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Organization & Enquiry Type */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-2">
                            Organization / University
                          </label>
                          <input
                            type="text"
                            value={formData.organization}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                organization: e.target.value,
                              })
                            }
                            placeholder="Company or Institution"
                            className="w-full px-4 py-3 rounded-xl bg-midnight/80 border border-white/10 text-sm text-white placeholder-secondarygrey/40 focus:outline-none focus:ring-2 focus:ring-techteal/50 transition-all"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-2">
                            Nature of Enquiry *
                          </label>
                          <select
                            value={formData.enquiryType}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                enquiryType: e.target.value,
                              })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-midnight/80 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-techteal/50 transition-all"
                          >
                            {enquiryOptions.map((opt) => (
                              <option
                                key={opt}
                                value={opt}
                                className="bg-midnight text-white"
                              >
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Message Area */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-2">
                          Brief Message or Agenda *
                        </label>
                        <textarea
                          rows={4}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          placeholder="Please outline the context of your discussion or invitation..."
                          className={`w-full px-4 py-3 rounded-xl bg-midnight/80 border text-sm text-white placeholder-secondarygrey/40 focus:outline-none focus:ring-2 focus:ring-techteal/50 transition-all resize-none ${
                            errors.message ? "border-rose-500" : "border-white/10"
                          }`}
                        />
                        {errors.message && (
                          <p className="text-[11px] text-rose-400 mt-1">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {serverError && (
                        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-2.5 text-xs text-rose-300">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{serverError}</span>
                        </div>
                      )}

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-ocean via-techteal to-techteal text-midnight font-bold text-xs uppercase tracking-wider shadow-glow-teal hover:opacity-95 disabled:opacity-60 transition-all"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Delivering Enquiry...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Submit Executive Enquiry</span>
                          </>
                        )}
                      </button>

                      <div className="text-[11px] text-secondarygrey/60 text-center">
                        Privacy respected. Submitted enquiries are sent securely to Rabindra Sah.
                      </div>
                    </form>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
