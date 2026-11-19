"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Award,
  CheckCircle2,
  Calendar,
  Lock,
  Eye,
  EyeOff,
  Plane,
  ShieldCheck,
  FileCheck,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profileData";

export const CertificationSection: React.FC = () => {
  const [showCredentialId, setShowCredentialId] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const cert = PROFILE_DATA.certification;

  return (
    <section id="certifications" className="py-24 bg-lightbg text-midnight relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-midnight/5 border border-midnight/10 text-xs font-bold tracking-widest text-ocean uppercase mb-4">
            Official Regulatory Certification
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-midnight tracking-tight">
            Aviation &amp; Remote Pilot Licensing
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Officially verified Remote Pilot License issued by the Directorate General of Civil Aviation (DGCA), India.
          </p>
        </div>

        {/* Certificate Card */}
        <div className="max-w-3xl mx-auto rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
          <div className="p-8 sm:p-10">
            
            <div className="flex flex-col sm:flex-row items-start justify-between gap-6 pb-6 border-b border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-ocean to-techteal text-white flex items-center justify-center shadow-md shrink-0">
                  <Plane className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-ocean">
                    DGCA Certified
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-midnight leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">
                    {cert.issuingBody}
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold shrink-0">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Active &amp; Verified</span>
              </div>
            </div>

            {/* Certificate Details */}
            <div className="py-6 space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-slate-400 font-medium">Issue Date:</span>
                  <div className="font-semibold text-slate-800 text-sm flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-ocean" />
                    <span>{cert.issueDate}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-slate-400 font-medium">Validity:</span>
                  <div className="font-semibold text-slate-800 text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{cert.expiration}</span>
                  </div>
                </div>
              </div>

              {/* Approved Categories */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Approved Flight Categories:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cert.categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-ocean/5 text-ocean border border-ocean/15"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Credential ID Privacy Guard (Per Brief Instructions) */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Official Credential ID
                  </div>
                  <div className="font-mono text-sm font-bold text-slate-800 mt-0.5">
                    {showCredentialId ? (
                      <span className="text-ocean">{cert.credentialId}</span>
                    ) : (
                      <span className="text-slate-400 tracking-widest">
                        IG22••••••••••••••27
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCredentialId(!showCredentialId)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    {showCredentialId ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hide ID</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Reveal ID (Consent)</span>
                      </>
                    )}
                  </button>

                  {cert.documentUrl && (
                    <button
                      type="button"
                      onClick={() => setShowDocumentModal(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-midnight text-white text-xs font-medium hover:bg-ocean transition-colors"
                    >
                      <FileCheck className="w-3.5 h-3.5" />
                      <span>View Credential</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="text-[11px] text-slate-400 italic">
                * Note: Full credential identification is protected by default in accordance with privacy rules.
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Credential Document Modal */}
      {showDocumentModal && cert.documentUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative max-w-3xl w-full bg-white rounded-2xl p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <h3 className="font-display font-bold text-lg text-midnight">
                DGCA Remote Pilot Licence — Verification
              </h3>
              <button
                type="button"
                onClick={() => setShowDocumentModal(false)}
                className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="relative h-96 w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
              <Image
                src={cert.documentUrl}
                alt="DGCA Remote Pilot Licence Document"
                fill
                className="object-contain"
              />
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setShowDocumentModal(false)}
                className="px-4 py-2 rounded-lg bg-midnight text-white text-xs font-semibold hover:bg-ocean transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
