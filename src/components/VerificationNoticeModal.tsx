"use client";

import React from "react";
import {
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  X,
  FileCheck2,
  ExternalLink,
  Info,
} from "lucide-react";
import { PROFILE_DATA, VerificationItem } from "@/data/profileData";

interface VerificationNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VerificationNoticeModal: React.FC<VerificationNoticeModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-midnight/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative max-w-3xl w-full max-h-[90vh] bg-deepblue rounded-3xl border border-white/10 shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-white/10 bg-midnight/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-techteal/10 text-techteal border border-techteal/20 flex items-center justify-center shadow-glow-teal">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-white">
                Factual Integrity &amp; Content Verification Audit
              </h3>
              <p className="text-xs text-secondarygrey mt-0.5">
                Transparent verification status for all biographical, career, and research claims.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-secondarygrey hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs text-secondarygrey">
          
          {/* Agency Compliance Notice */}
          <div className="p-4 rounded-xl bg-midnight/80 border border-techteal/20 flex items-start gap-3">
            <Info className="w-5 h-5 text-techteal shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="text-white font-semibold">
                Agency Factual Standard:
              </strong>{" "}
              In strict compliance with editorial guidelines, no missing dates, unverified patents, 
              or fabricated corporate testimonials have been invented. All displayed items reflect the 
              exact source records from <code className="text-techteal">rabindrasah.com</code> and verified credentials.
            </div>
          </div>

          {/* Verification Items Checklist */}
          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-white">
              Audit Checklist ({PROFILE_DATA.verificationAuditItems.length} Monitored Items):
            </div>

            <div className="space-y-2.5">
              {PROFILE_DATA.verificationAuditItems.map((item: VerificationItem) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-midnight/60 border border-white/5 space-y-2 hover:border-white/10 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold text-white flex items-center gap-2">
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/5 text-secondarygrey">
                        {item.section}
                      </span>
                      <span>{item.field}</span>
                    </div>

                    {item.status === "verified" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Verified Sourced</span>
                      </span>
                    ) : item.status === "pending_confirmation" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-gold/10 text-gold border border-gold/30">
                        <AlertCircle className="w-3 h-3" />
                        <span>Needs Confirmation</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-ocean/20 text-ocean-light border border-ocean/30">
                        <Info className="w-3 h-3" />
                        <span>Contextual Scope</span>
                      </span>
                    )}
                  </div>

                  <div className="text-xs text-brandwhite/90">
                    <strong className="text-secondarygrey/70">Displayed:</strong>{" "}
                    {item.currentDisplay}
                  </div>

                  <div className="text-[11px] text-secondarygrey/70 italic">
                    {item.note}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Omitted Items Log */}
          <div className="p-4 rounded-xl bg-midnight/90 border border-white/5 space-y-2 text-xs">
            <div className="font-semibold text-white">Excluded Unsupported Metrics Log:</div>
            <p className="text-secondarygrey/80">
              The legacy homepage counters (120+ Global Leadership, 18 End-to-End Expertise, 85% Strategic Execution, 
              200+ Global Projects, 100% Employee Satisfaction) and generic template client reviews have been removed 
              from this executive platform to maintain authentic credibility.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="p-5 border-t border-white/10 bg-midnight/50 flex items-center justify-between text-xs">
          <span className="text-secondarygrey/60 font-mono">
            Audit Checklist v1.0 — Ready for Stakeholder Sign-Off
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors"
          >
            Close Audit
          </button>
        </div>

      </div>
    </div>
  );
};
