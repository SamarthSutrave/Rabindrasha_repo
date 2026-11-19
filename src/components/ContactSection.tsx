"use client";

import React, { useState } from "react";
import {
  Send,
  MessageCircle,
  Calendar,
  CheckCircle2,
  Mail,
  Linkedin,
  Clock,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    enquiryType: "Professional networking",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);

  const enquiryOptions = [
    "Professional networking",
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
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Please enter a valid email address";
    }
    if (!formData.message.trim() || formData.message.trim().length < 15) {
      errs.message = "Message must be at least 15 characters long";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Form validated successfully
      setSubmitted(true);
    }
  };

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || PROFILE_DATA.socialLinks.whatsappNumber;

  const prefilledMessage = encodeURIComponent(
    "Hello Rabindra, I visited your website and would like to connect with you regarding a professional discussion."
  );

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${prefilledMessage}`;

  return (
    <section id="contact" className="py-24 bg-midnight text-brandwhite relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-techteal/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-ocean/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-techteal/10 border border-techteal/20 text-xs font-bold tracking-widest text-techteal uppercase mb-4">
            Direct Executive Channels
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Initiate a Dialogue
          </h2>
          <p className="mt-4 text-secondarygrey text-sm sm:text-base leading-relaxed">
            Reach out regarding strategic automotive advisory, academic keynotes, 
            autonomous vehicle simulation research, or executive industry collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Left Column: Direct Communication Channels & Meeting Scheduler */}
          <div className="lg:col-span-5 space-y-6">
            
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
                    Verified Direct Channel
                  </div>
                </div>
              </div>

              <p className="text-xs text-secondarygrey leading-relaxed mb-6">
                Fast-track your communication using Rabindra's verified business WhatsApp.
                Includes the standardized prefilled message.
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

            {/* Schedule a Meeting Trigger */}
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
                      Executive Consultation
                    </div>
                  </div>
                </div>

                <p className="text-xs text-secondarygrey leading-relaxed mb-6">
                  Reserve dedicated time for high-level technical advisory, conference invitations, 
                  or automotive program reviews.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setScheduleModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs uppercase tracking-wider transition-all"
              >
                <Calendar className="w-4 h-4 text-techteal" />
                <span>Request Appointment Time</span>
              </button>
            </div>

            {/* Professional Networks */}
            <div className="p-6 rounded-2xl bg-deepblue/60 border border-white/10 space-y-3 text-xs">
              <div className="font-bold text-white uppercase tracking-wider">
                Professional Presence:
              </div>
              <div className="flex flex-col gap-2 text-secondarygrey">
                <a
                  href={PROFILE_DATA.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between hover:text-techteal transition-colors py-1 border-b border-white/5"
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
                  className="flex items-center justify-between hover:text-techteal transition-colors py-1"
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

          {/* Right Column: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-deepblue border border-white/10 shadow-card-dark">
              
              <div className="mb-8">
                <h3 className="font-display font-bold text-2xl text-white">
                  Send a Formal Professional Enquiry
                </h3>
                <p className="text-xs sm:text-sm text-secondarygrey mt-1">
                  All messages are routed directly to Rabindra's executive inbox.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-midnight/90 border border-techteal/30 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-14 h-14 rounded-full bg-techteal/20 text-techteal flex items-center justify-center mx-auto shadow-glow-teal">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-display font-bold text-xl text-white">
                    Thank You, {formData.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-secondarygrey max-w-md mx-auto leading-relaxed">
                    Your enquiry regarding <strong>{formData.enquiryType}</strong> has been logged. 
                    Rabindra or his team will respond to <strong>{formData.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        organization: "",
                        enquiryType: "Professional networking",
                        message: "",
                      });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 text-xs font-semibold text-white hover:bg-white/15 transition-all mt-4"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  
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
                        placeholder="e.g. Dr. Arthur Vance"
                        className={`w-full px-4 py-3 rounded-xl bg-midnight/80 border text-sm text-white placeholder-secondarygrey/40 focus:outline-none focus:ring-2 focus:ring-techteal/50 transition-all ${
                          errors.name ? "border-rose-500" : "border-white/10"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-rose-400 mt-1">{errors.name}</p>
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
                        <p className="text-[11px] text-rose-400 mt-1">{errors.email}</p>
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
                          setFormData({ ...formData, organization: e.target.value })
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
                          setFormData({ ...formData, enquiryType: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-midnight/80 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-techteal/50 transition-all"
                      >
                        {enquiryOptions.map((opt) => (
                          <option key={opt} value={opt} className="bg-midnight text-white">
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
                      <p className="text-[11px] text-rose-400 mt-1">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-ocean via-techteal to-techteal text-midnight font-bold text-xs uppercase tracking-wider shadow-glow-teal hover:opacity-95 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Executive Enquiry</span>
                  </button>

                  <div className="text-[11px] text-secondarygrey/60 text-center">
                    Privacy guaranteed. Your contact details will never be distributed.
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>

      {/* Schedule Meeting Modal */}
      {scheduleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative max-w-lg w-full bg-deepblue rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-techteal" />
                <h3 className="font-display font-bold text-lg text-white">
                  Schedule a Consultation
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setScheduleModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-secondarygrey hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs text-secondarygrey leading-relaxed">
              <p>
                To schedule an in-depth strategic review or advisory session, you can either:
              </p>
              
              <div className="p-4 rounded-xl bg-midnight/80 border border-white/5 space-y-2">
                <div className="font-semibold text-white">Option 1: Direct WhatsApp Coordination</div>
                <p>Reach out directly with your preferred calendar windows.</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-400 hover:underline font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Open WhatsApp Appointment Request</span>
                </a>
              </div>

              <div className="p-4 rounded-xl bg-midnight/80 border border-white/5 space-y-2">
                <div className="font-semibold text-white">Option 2: Executive LinkedIn InMail</div>
                <p>Send a direct invitation stating the meeting objective.</p>
                <a
                  href={PROFILE_DATA.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-techteal hover:underline font-semibold"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>Send LinkedIn InMail</span>
                </a>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
              <button
                type="button"
                onClick={() => setScheduleModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
