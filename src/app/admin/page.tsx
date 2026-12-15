"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Lock,
  LogOut,
  Plus,
  Save,
  CheckCircle2,
  AlertCircle,
  Calendar,
  FileText,
  Briefcase,
  Mic,
  Trophy,
  Building2,
  FolderGit2,
  Award,
  Video,
  GraduationCap,
  Shield,
  Database,
  UserCheck,
  Clock,
  XCircle,
  Play,
  Upload,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  AffiliationCategory,
  AppointmentBooking,
  CmsDatabase,
  InsightCategory,
} from "@/lib/cmsTypes";
import { getDefaultCmsDatabase } from "@/data/profileData";
import { useCmsData } from "@/context/CmsContext";
import { extractYouTubeId, getYouTubeThumbnail } from "@/lib/youtube";
import { AdminItemCard, AdminMediaEditor } from "@/components/admin/AdminPrimitives";

type AdminTab =
  | "videos"
  | "insights"
  | "events"
  | "sports"
  | "roles"
  | "experience"
  | "education"
  | "projects"
  | "certifications"
  | "achievements"
  | "appointments"
  | "booking"
  | "brand";

const VIDEO_CATEGORIES = [
  "Keynote",
  "Maritime Tech",
  "Automotive & AV",
  "Leadership",
  "Event Highlight",
  "Interview",
  "Other",
];

function moveItem<T>(list: T[], index: number, delta: -1 | 1): T[] {
  const next = [...list];
  const target = index + delta;
  if (target < 0 || target >= next.length) return next;
  const [removed] = next.splice(index, 1);
  next.splice(target, 0, removed);
  return next;
}

export default function AdminCmsPage() {
  const { refreshCms } = useCmsData();
  const [authStatus, setAuthStatus] = useState<{
    checked: boolean;
    configured: boolean;
    authenticated: boolean;
    storageMode?: string;
    supabaseConfigured?: boolean;
    emailConfigured?: boolean;
    calendarConfigured?: boolean;
  }>({ checked: false, configured: false, authenticated: false });

  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  const [draftData, setDraftData] = useState<CmsDatabase>(getDefaultCmsDatabase());
  const [appointments, setAppointments] = useState<AppointmentBooking[]>([]);
  const [activeTab, setActiveTab] = useState<AdminTab>("videos");
  const [saving, setSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Quick Add YouTube Video state
  const [quickYtUrl, setQuickYtUrl] = useState("");
  const [quickYtTitle, setQuickYtTitle] = useState("");
  const [quickYtCategory, setQuickYtCategory] = useState("Keynote");
  const [quickYtDate, setQuickYtDate] = useState("12/2026");
  const [quickYtDesc, setQuickYtDesc] = useState("");

  const updateDraft = useCallback(
    (updater: (prev: CmsDatabase) => CmsDatabase) => {
      setDraftData((prev) => updater(prev));
      setHasUnsavedChanges(true);
    },
    []
  );

  const loadAdminState = useCallback(async () => {
    try {
      const authRes = await fetch("/api/cms/auth", { cache: "no-store" });
      const authJson = await authRes.json();
      setAuthStatus({
        checked: true,
        configured: Boolean(authJson.configured),
        authenticated: Boolean(authJson.authenticated),
        storageMode: authJson.storageMode,
        supabaseConfigured: Boolean(authJson.supabaseConfigured),
        emailConfigured: authJson.emailConfigured,
        calendarConfigured: authJson.calendarConfigured,
      });

      if (authJson.authenticated) {
        const [cmsRes, apptRes] = await Promise.all([
          fetch("/api/cms?includeDrafts=1", { cache: "no-store" }),
          fetch("/api/bookings?all=1", { cache: "no-store" }),
        ]);
        const cmsJson = await cmsRes.json();
        if (cmsJson.ok && cmsJson.data) {
          setDraftData(cmsJson.data);
          setHasUnsavedChanges(false);
        }
        const apptJson = await apptRes.json();
        if (apptJson.ok && Array.isArray(apptJson.bookings)) {
          setAppointments(apptJson.bookings);
        }
      }
    } catch {
      setAuthStatus({ checked: true, configured: false, authenticated: false });
    }
  }, []);

  useEffect(() => {
    loadAdminState();
  }, [loadAdminState]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch("/api/cms/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      setAuthError(json.error || "Login failed");
      return;
    }
    setPassword("");
    await loadAdminState();
  };

  const handleLogout = async () => {
    await fetch("/api/cms/auth", { method: "DELETE" });
    setAuthStatus((prev) => ({ ...prev, authenticated: false }));
  };

  const persistCms = async (payload: CmsDatabase, successMsg?: string) => {
    setSaving(true);
    setSaveFeedback(null);
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: payload }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setSaveFeedback({
          type: "error",
          text: json.error || "Failed to save CMS changes.",
        });
        return false;
      }
      setDraftData(json.data);
      setHasUnsavedChanges(false);
      await refreshCms();
      setSaveFeedback({
        type: "success",
        text:
          successMsg ||
          `Saved & published cleanly to ${
            authStatus.supabaseConfigured ? "Supabase PostgreSQL" : "storage"
          }.`,
      });
      return true;
    } catch {
      setSaveFeedback({
        type: "error",
        text: "Network error saving CMS changes.",
      });
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAll = () => persistCms(draftData);

  const handleQuickAddVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    const ytId = extractYouTubeId(quickYtUrl);
    if (!ytId) {
      setSaveFeedback({
        type: "error",
        text: "Please enter a valid YouTube link (watch?v=, youtu.be/, or shorts/).",
      });
      return;
    }
    if (!quickYtTitle.trim()) {
      setSaveFeedback({ type: "error", text: "Please enter a video title." });
      return;
    }

    const currentVideos = draftData.videos || [];
    const nextOrder =
      currentVideos.length > 0
        ? Math.max(...currentVideos.map((v) => v.order || 0)) + 1
        : 1;

    const newVideo = {
      id: `vid-${Date.now()}`,
      title: quickYtTitle.trim(),
      youtubeUrl: quickYtUrl.trim(),
      category: quickYtCategory,
      date: quickYtDate.trim() || "12/2026",
      description: quickYtDesc.trim(),
      order: nextOrder,
      published: true,
    };

    const nextPayload: CmsDatabase = {
      ...draftData,
      videos: [...currentVideos, newVideo],
    };

    const saved = await persistCms(
      nextPayload,
      "YouTube video added and published as an ordered block on the site!"
    );
    if (saved) {
      setQuickYtUrl("");
      setQuickYtTitle("");
      setQuickYtDesc("");
    }
  };

  const uploadMediaFile = async (
    file: File,
    onSuccess: (url: string, mediaType: "photo" | "video") => void
  ) => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/media/upload", { method: "POST", body: fd });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      setSaveFeedback({
        type: "error",
        text: json.error || "Media upload failed.",
      });
      return;
    }
    onSuccess(json.url, json.mediaType);
  };

  const handleCancelAppointment = async (id: string) => {
    const res = await fetch(`/api/bookings?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (json.ok) {
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: "cancelled" } : a))
      );
      setSaveFeedback({
        type: "success",
        text: `Appointment ${id} cancelled and slot released.`,
      });
    }
  };

  const tabs: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
    { id: "videos", label: "YouTube Videos", icon: <Video className="w-3.5 h-3.5" /> },
    { id: "insights", label: "Articles & Blogs", icon: <FileText className="w-3.5 h-3.5" /> },
    { id: "events", label: "Events", icon: <Mic className="w-3.5 h-3.5" /> },
    { id: "sports", label: "Games & Sports", icon: <Trophy className="w-3.5 h-3.5" /> },
    { id: "roles", label: "Roles", icon: <Building2 className="w-3.5 h-3.5" /> },
    { id: "experience", label: "Experience", icon: <Briefcase className="w-3.5 h-3.5" /> },
    { id: "education", label: "Education", icon: <GraduationCap className="w-3.5 h-3.5" /> },
    { id: "projects", label: "Projects", icon: <FolderGit2 className="w-3.5 h-3.5" /> },
    { id: "certifications", label: "Certifications", icon: <Shield className="w-3.5 h-3.5" /> },
    { id: "achievements", label: "Achievements", icon: <Award className="w-3.5 h-3.5" /> },
    { id: "appointments", label: "Booked Slots", icon: <Clock className="w-3.5 h-3.5" /> },
    { id: "booking", label: "Calendar Rules", icon: <Calendar className="w-3.5 h-3.5" /> },
    { id: "brand", label: "Hero & Bio", icon: <UserCheck className="w-3.5 h-3.5" /> },
  ];

  const previewThumb = getYouTubeThumbnail(quickYtUrl);

  return (
    <div className="flex flex-col min-h-screen bg-midnight text-brandwhite">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 w-[95%] max-w-[1800px] mx-auto px-3 sm:px-5 lg:px-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-techteal">
              Full Content &amp; Video Management System
            </span>
            <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-white mt-1">
              Rabindra Sah — Executive Admin Console
            </h1>
            <p className="text-xs sm:text-sm text-secondarygrey mt-1">
              Full Create, Edit, Reorder, Publish, and Delete (CRUD) controls across YouTube
              videos, articles, events, career, projects, appointments, and profile content.
            </p>
          </div>

          {authStatus.authenticated && (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSaveAll}
                disabled={saving}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-glow-teal hover:opacity-95 disabled:opacity-50 transition-all ${
                  hasUnsavedChanges
                    ? "bg-gradient-to-r from-gold to-techteal text-midnight animate-pulse"
                    : "bg-gradient-to-r from-ocean to-techteal text-midnight"
                }`}
              >
                <Save className="w-4 h-4" />
                <span>
                  {saving
                    ? "Saving..."
                    : hasUnsavedChanges
                    ? "Save & Publish Changes *"
                    : "Save & Publish"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-secondarygrey hover:text-white"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>

        {/* Backend Status Cards */}
        {authStatus.checked && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 text-xs">
            <div className="p-4 rounded-xl bg-deepblue border border-white/10 flex items-center justify-between gap-2">
              <span className="text-secondarygrey flex items-center gap-1.5">
                <Database className="w-4 h-4 text-techteal" />
                <span>Database</span>
              </span>
              <span
                className={`font-mono font-semibold ${
                  authStatus.supabaseConfigured ? "text-emerald-400" : "text-gold"
                }`}
              >
                {authStatus.supabaseConfigured
                  ? "Supabase Connected"
                  : `Local (${authStatus.storageMode || "filesystem"})`}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-deepblue border border-white/10 flex items-center justify-between gap-2">
              <span className="text-secondarygrey">Admin Security</span>
              <span
                className={`font-mono ${
                  authStatus.configured ? "text-emerald-400" : "text-gold"
                }`}
              >
                {authStatus.configured ? "Protected" : "Set CMS_ADMIN_PASSWORD"}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-deepblue border border-white/10 flex items-center justify-between gap-2">
              <span className="text-secondarygrey">Email Delivery</span>
              <span
                className={`font-mono ${
                  authStatus.emailConfigured ? "text-emerald-400" : "text-gold"
                }`}
              >
                {authStatus.emailConfigured ? "Connected" : "Needs SMTP / Resend"}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-deepblue border border-white/10 flex items-center justify-between gap-2">
              <span className="text-secondarygrey">Calendar Sync</span>
              <span
                className={`font-mono ${
                  authStatus.calendarConfigured ? "text-emerald-400" : "text-secondarygrey"
                }`}
              >
                {authStatus.calendarConfigured ? "Google Calendar" : "Slot Store + ICS"}
              </span>
            </div>
          </div>
        )}

        {!authStatus.checked ? (
          <div className="p-12 text-center text-sm text-secondarygrey">
            Loading content manager...
          </div>
        ) : !authStatus.authenticated ? (
          <div className="max-w-md mx-auto p-8 rounded-2xl bg-deepblue border border-white/10 shadow-card-dark space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-techteal/10 text-techteal flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display font-bold text-lg text-white">
                  Administrator Sign In
                </h2>
                <p className="text-xs text-secondarygrey">
                  Enter your configured CMS Admin Password
                </p>
              </div>
            </div>

            {!authStatus.configured && (
              <div className="p-3.5 rounded-xl bg-gold/10 border border-gold/30 text-xs text-gold space-y-1">
                <div>
                  Set <code>CMS_ADMIN_PASSWORD</code> and <code>CMS_AUTH_SECRET</code> in{" "}
                  <code>.env.local</code> (or hosting environment variables).
                </div>
                {!authStatus.supabaseConfigured && (
                  <div>
                    To persist edits in Supabase, also add <code>SUPABASE_URL</code> +{" "}
                    <code>SUPABASE_SERVICE_ROLE_KEY</code> and run <code>supabase/schema.sql</code>.
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Administrator password"
                required
                className="w-full px-4 py-3 rounded-xl bg-midnight border border-white/10 text-sm text-white focus:outline-none focus:border-techteal"
              />

              {authError && <div className="text-xs text-rose-400">{authError}</div>}

              <button
                type="submit"
                disabled={!authStatus.configured}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-ocean to-techteal text-midnight font-bold text-xs uppercase tracking-wider disabled:opacity-50"
              >
                Unlock Admin Console
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            {saveFeedback && (
              <div
                className={`p-4 rounded-xl border text-xs flex items-center gap-2 ${
                  saveFeedback.type === "success"
                    ? "bg-techteal/10 border-techteal/30 text-techteal"
                    : "bg-rose-500/10 border-rose-500/30 text-rose-300"
                }`}
              >
                {saveFeedback.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{saveFeedback.text}</span>
              </div>
            )}

            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-2 p-2 rounded-2xl bg-deepblue border border-white/10">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    activeTab === tab.id
                      ? "bg-techteal text-midnight shadow-glow-teal"
                      : "text-secondarygrey hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* ================= TAB: YOUTUBE VIDEOS ================= */}
            {activeTab === "videos" && (
              <div className="space-y-6">
                {/* Quick Paste YouTube Link Creator */}
                <form
                  onSubmit={handleQuickAddVideo}
                  className="p-6 rounded-2xl bg-deepblue border border-techteal/30 shadow-card-dark space-y-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
                        <Video className="w-5 h-5 text-techteal" />
                        <span>Post New YouTube Video Block</span>
                      </h2>
                      <p className="text-xs text-secondarygrey mt-0.5">
                        Paste any YouTube URL below. It will appear immediately as a neat ordered
                        block on the website and play inline without redirecting to YouTube.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div className="lg:col-span-8 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          value={quickYtUrl}
                          onChange={(e) => setQuickYtUrl(e.target.value)}
                          placeholder="Paste YouTube URL (e.g. https://youtu.be/...)"
                          required
                          className="px-3.5 py-2.5 rounded-xl bg-midnight border border-white/10 text-xs text-white focus:border-techteal focus:outline-none"
                        />
                        <input
                          value={quickYtTitle}
                          onChange={(e) => setQuickYtTitle(e.target.value)}
                          placeholder="Video Title *"
                          required
                          className="px-3.5 py-2.5 rounded-xl bg-midnight border border-white/10 text-xs text-white focus:border-techteal focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <select
                          value={quickYtCategory}
                          onChange={(e) => setQuickYtCategory(e.target.value)}
                          className="px-3.5 py-2.5 rounded-xl bg-midnight border border-white/10 text-xs text-white"
                        >
                          {VIDEO_CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        <input
                          value={quickYtDate}
                          onChange={(e) => setQuickYtDate(e.target.value)}
                          placeholder="Date (MM/YYYY)"
                          className="px-3.5 py-2.5 rounded-xl bg-midnight border border-white/10 text-xs font-mono text-white"
                        />
                      </div>

                      <textarea
                        rows={2}
                        value={quickYtDesc}
                        onChange={(e) => setQuickYtDesc(e.target.value)}
                        placeholder="Short description / topic context (optional)"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-midnight border border-white/10 text-xs text-white focus:border-techteal focus:outline-none"
                      />

                      <button
                        type="submit"
                        disabled={saving}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-ocean to-techteal text-midnight font-bold text-xs uppercase tracking-wider shadow-glow-teal"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add &amp; Publish Video Block</span>
                      </button>
                    </div>

                    {/* Live Thumbnail Preview Box */}
                    <div className="lg:col-span-4">
                      <div className="rounded-xl overflow-hidden bg-midnight border border-white/10 aspect-video relative flex items-center justify-center">
                        {previewThumb ? (
                          <>
                            <img
                              src={previewThumb}
                              alt="YouTube thumbnail preview"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-midnight/30 flex items-center justify-center">
                              <div className="w-11 h-11 rounded-full bg-techteal text-midnight flex items-center justify-center shadow-glow-teal">
                                <Play className="w-5 h-5 fill-current ml-0.5" />
                              </div>
                            </div>
                          </>
                        ) : (
                          <span className="text-[11px] text-secondarygrey/60 text-center px-4">
                            Paste a YouTube link to preview thumbnail block here
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </form>

                {/* Existing Videos List (Full Edit / Reorder / Delete / Publish) */}
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-lg text-white">
                    Published &amp; Draft Video Blocks ({(draftData.videos || []).length})
                  </h3>

                  {(draftData.videos || []).map((vid, idx) => {
                    const thumb = getYouTubeThumbnail(vid.youtubeUrl);
                    return (
                      <AdminItemCard
                        key={vid.id}
                        idLabel={`Order #${vid.order ?? idx + 1} · ${vid.title}`}
                        published={vid.published !== false}
                        canMoveUp={idx > 0}
                        canMoveDown={idx < (draftData.videos || []).length - 1}
                        onMoveUp={() =>
                          updateDraft((d) => {
                            const reordered = moveItem(d.videos || [], idx, -1).map(
                              (v, i) => ({ ...v, order: i + 1 })
                            );
                            return { ...d, videos: reordered };
                          })
                        }
                        onMoveDown={() =>
                          updateDraft((d) => {
                            const reordered = moveItem(d.videos || [], idx, 1).map(
                              (v, i) => ({ ...v, order: i + 1 })
                            );
                            return { ...d, videos: reordered };
                          })
                        }
                        onTogglePublish={() =>
                          updateDraft((d) => {
                            const next = [...(d.videos || [])];
                            next[idx] = { ...vid, published: !vid.published };
                            return { ...d, videos: next };
                          })
                        }
                        onDelete={() =>
                          updateDraft((d) => ({
                            ...d,
                            videos: (d.videos || [])
                              .filter((_, i) => i !== idx)
                              .map((v, i) => ({ ...v, order: i + 1 })),
                          }))
                        }
                      >
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                          <div className="md:col-span-3 aspect-video rounded-xl overflow-hidden bg-midnight border border-white/10">
                            {thumb ? (
                              <img
                                src={thumb}
                                alt={vid.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-xs text-rose-400">
                                Invalid YouTube URL
                              </div>
                            )}
                          </div>

                          <div className="md:col-span-9 space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                              <input
                                value={vid.title}
                                onChange={(e) =>
                                  updateDraft((d) => {
                                    const next = [...(d.videos || [])];
                                    next[idx] = { ...vid, title: e.target.value };
                                    return { ...d, videos: next };
                                  })
                                }
                                placeholder="Video Title"
                                className="sm:col-span-2 px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                              />
                              <select
                                value={vid.category}
                                onChange={(e) =>
                                  updateDraft((d) => {
                                    const next = [...(d.videos || [])];
                                    next[idx] = { ...vid, category: e.target.value };
                                    return { ...d, videos: next };
                                  })
                                }
                                className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                              >
                                {VIDEO_CATEGORIES.map((c) => (
                                  <option key={c} value={c}>
                                    {c}
                                  </option>
                                ))}
                              </select>
                              <div className="flex gap-2">
                                <input
                                  value={vid.date}
                                  onChange={(e) =>
                                    updateDraft((d) => {
                                      const next = [...(d.videos || [])];
                                      next[idx] = { ...vid, date: e.target.value };
                                      return { ...d, videos: next };
                                    })
                                  }
                                  placeholder="MM/YYYY"
                                  className="w-24 px-2.5 py-2 rounded-lg bg-midnight border border-white/10 text-xs font-mono text-white"
                                />
                                <input
                                  type="number"
                                  min={1}
                                  value={vid.order ?? idx + 1}
                                  onChange={(e) =>
                                    updateDraft((d) => {
                                      const next = [...(d.videos || [])];
                                      next[idx] = { ...vid, order: Number(e.target.value) };
                                      return { ...d, videos: next };
                                    })
                                  }
                                  title="Display Order"
                                  className="w-16 px-2 py-2 rounded-lg bg-midnight border border-white/10 text-xs font-mono text-white"
                                />
                              </div>
                            </div>

                            <input
                              value={vid.youtubeUrl}
                              onChange={(e) =>
                                updateDraft((d) => {
                                  const next = [...(d.videos || [])];
                                  next[idx] = { ...vid, youtubeUrl: e.target.value };
                                  return { ...d, videos: next };
                                })
                              }
                              placeholder="YouTube URL"
                              className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                            />

                            <textarea
                              rows={2}
                              value={vid.description || ""}
                              onChange={(e) =>
                                updateDraft((d) => {
                                  const next = [...(d.videos || [])];
                                  next[idx] = { ...vid, description: e.target.value };
                                  return { ...d, videos: next };
                                })
                              }
                              placeholder="Description"
                              className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                            />
                          </div>
                        </div>
                      </AdminItemCard>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ================= TAB: ARTICLES, BLOGS & NEWS ================= */}
            {activeTab === "insights" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-display font-bold text-xl text-white">
                    Articles, Blogs, Publications &amp; News ({draftData.insights.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((d) => ({
                        ...d,
                        insights: [
                          {
                            id: `insight-${Date.now()}`,
                            title: "New Article / Blog",
                            date: "12/2026",
                            category: "Article",
                            coverPhoto:
                              "https://rabindrasah.com/wp-content/uploads/2026/03/Digital_Manufacturing_4bb2fb8352.webp",
                            description: "",
                            content: "",
                            readTime: "4 min read",
                            externalUrl: "",
                            photos: [],
                            videos: [],
                            published: true,
                          },
                          ...d.insights,
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-techteal text-midnight text-xs font-bold uppercase"
                  >
                    <Plus className="w-4 h-4" /> Add Article / Blog
                  </button>
                </div>

                {draftData.insights.map((post, idx) => (
                  <AdminItemCard
                    key={post.id}
                    idLabel={`${post.category} · ${post.title}`}
                    published={post.published !== false}
                    canMoveUp={idx > 0}
                    canMoveDown={idx < draftData.insights.length - 1}
                    onMoveUp={() =>
                      updateDraft((d) => ({
                        ...d,
                        insights: moveItem(d.insights, idx, -1),
                      }))
                    }
                    onMoveDown={() =>
                      updateDraft((d) => ({
                        ...d,
                        insights: moveItem(d.insights, idx, 1),
                      }))
                    }
                    onTogglePublish={() =>
                      updateDraft((d) => {
                        const next = [...d.insights];
                        next[idx] = { ...post, published: !post.published };
                        return { ...d, insights: next };
                      })
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        insights: d.insights.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                      <input
                        value={post.title}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.insights];
                            next[idx] = { ...post, title: e.target.value };
                            return { ...d, insights: next };
                          })
                        }
                        placeholder="Title"
                        className="md:col-span-2 px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={post.date}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.insights];
                            next[idx] = { ...post, date: e.target.value };
                            return { ...d, insights: next };
                          })
                        }
                        placeholder="MM/YYYY"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs font-mono text-white"
                      />
                      <select
                        value={post.category}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.insights];
                            next[idx] = {
                              ...post,
                              category: e.target.value as InsightCategory,
                            };
                            return { ...d, insights: next };
                          })
                        }
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      >
                        {(
                          [
                            "Article",
                            "Blog",
                            "Publication",
                            "News",
                            "Technology Insight",
                            "LinkedIn Insight",
                          ] as InsightCategory[]
                        ).map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <input
                        value={post.readTime || ""}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.insights];
                            next[idx] = { ...post, readTime: e.target.value };
                            return { ...d, insights: next };
                          })
                        }
                        placeholder="Read time (e.g. 4 min read)"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                      <div className="md:col-span-5 flex gap-1.5">
                        <input
                          value={post.coverPhoto}
                          onChange={(e) =>
                            updateDraft((d) => {
                              const next = [...d.insights];
                              next[idx] = { ...post, coverPhoto: e.target.value };
                              return { ...d, insights: next };
                            })
                          }
                          placeholder="Cover Photo URL"
                          className="flex-1 px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                        />
                        <label className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 cursor-pointer text-xs text-techteal shrink-0">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Cover</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (!f) return;
                              uploadMediaFile(f, (url) =>
                                updateDraft((d) => {
                                  const next = [...d.insights];
                                  next[idx] = { ...post, coverPhoto: url };
                                  return { ...d, insights: next };
                                })
                              );
                            }}
                          />
                        </label>
                      </div>

                      <input
                        value={post.externalUrl || ""}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.insights];
                            next[idx] = { ...post, externalUrl: e.target.value };
                            return { ...d, insights: next };
                          })
                        }
                        placeholder="External Publication URL (optional)"
                        className="md:col-span-7 px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                    </div>

                    <textarea
                      rows={2}
                      value={post.description}
                      onChange={(e) =>
                        updateDraft((d) => {
                          const next = [...d.insights];
                          next[idx] = { ...post, description: e.target.value };
                          return { ...d, insights: next };
                        })
                      }
                      placeholder="Short Summary Description"
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                    />

                    <textarea
                      rows={5}
                      value={post.content || ""}
                      onChange={(e) =>
                        updateDraft((d) => {
                          const next = [...d.insights];
                          next[idx] = { ...post, content: e.target.value };
                          return { ...d, insights: next };
                        })
                      }
                      placeholder="Full Article / Blog Content"
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                    />

                    <AdminMediaEditor
                      photos={post.photos || []}
                      videos={post.videos || []}
                      onUpload={uploadMediaFile}
                      onChange={(photos, videos) =>
                        updateDraft((d) => {
                          const next = [...d.insights];
                          next[idx] = { ...post, photos, videos };
                          return { ...d, insights: next };
                        })
                      }
                    />
                  </AdminItemCard>
                ))}
              </div>
            )}

            {/* ================= TAB: EVENTS ================= */}
            {activeTab === "events" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-display font-bold text-xl text-white">
                    Events &amp; Speaking Engagements ({draftData.events.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((d) => ({
                        ...d,
                        events: [
                          {
                            id: `evt-${Date.now()}`,
                            title: "New Event / Speaking Engagement",
                            date: "12/2026",
                            organizer: "",
                            location: "",
                            role: "Keynote Speaker",
                            shortDescription: "",
                            keyDetails: [],
                            photos: [],
                            videos: [],
                            published: true,
                          },
                          ...d.events,
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-techteal text-midnight text-xs font-bold uppercase"
                  >
                    <Plus className="w-4 h-4" /> Add Event
                  </button>
                </div>

                {draftData.events.map((evt, idx) => (
                  <AdminItemCard
                    key={evt.id}
                    idLabel={`${evt.date} · ${evt.title}`}
                    published={evt.published !== false}
                    onTogglePublish={() =>
                      updateDraft((d) => {
                        const next = [...d.events];
                        next[idx] = { ...evt, published: !evt.published };
                        return { ...d, events: next };
                      })
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        events: d.events.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <input
                        value={evt.title}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.events];
                            next[idx] = { ...evt, title: e.target.value };
                            return { ...d, events: next };
                          })
                        }
                        placeholder="Event Title"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={evt.date}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.events];
                            next[idx] = { ...evt, date: e.target.value };
                            return { ...d, events: next };
                          })
                        }
                        placeholder="Date (MM/YYYY)"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs font-mono text-white"
                      />
                      <input
                        value={evt.role}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.events];
                            next[idx] = { ...evt, role: e.target.value };
                            return { ...d, events: next };
                          })
                        }
                        placeholder="Participation Role"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={evt.organizer}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.events];
                            next[idx] = { ...evt, organizer: e.target.value };
                            return { ...d, events: next };
                          })
                        }
                        placeholder="Organizer"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={evt.location}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.events];
                            next[idx] = { ...evt, location: e.target.value };
                            return { ...d, events: next };
                          })
                        }
                        placeholder="Location"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                    </div>

                    <textarea
                      rows={2}
                      value={evt.shortDescription}
                      onChange={(e) =>
                        updateDraft((d) => {
                          const next = [...d.events];
                          next[idx] = { ...evt, shortDescription: e.target.value };
                          return { ...d, events: next };
                        })
                      }
                      placeholder="Short Description"
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                    />

                    <textarea
                      rows={3}
                      value={(evt.keyDetails || []).join("\n")}
                      onChange={(e) =>
                        updateDraft((d) => {
                          const next = [...d.events];
                          next[idx] = {
                            ...evt,
                            keyDetails: e.target.value.split("\n"),
                          };
                          return { ...d, events: next };
                        })
                      }
                      placeholder="Key Details (one bullet point per line)"
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                    />

                    <AdminMediaEditor
                      photos={evt.photos}
                      videos={evt.videos || []}
                      onUpload={uploadMediaFile}
                      onChange={(photos, videos) =>
                        updateDraft((d) => {
                          const next = [...d.events];
                          next[idx] = { ...evt, photos, videos };
                          return { ...d, events: next };
                        })
                      }
                    />
                  </AdminItemCard>
                ))}
              </div>
            )}

            {/* ================= TAB: GAMES & SPORTS ================= */}
            {activeTab === "sports" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-display font-bold text-xl text-white">
                    Games &amp; Sports ({draftData.sports.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((d) => ({
                        ...d,
                        sports: [
                          {
                            id: `sport-${Date.now()}`,
                            title: "New Sports Activity",
                            date: "12/2026",
                            description: "",
                            achievements: "",
                            photos: [],
                            videos: [],
                            published: true,
                          },
                          ...d.sports,
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-techteal text-midnight text-xs font-bold uppercase"
                  >
                    <Plus className="w-4 h-4" /> Add Activity
                  </button>
                </div>

                {draftData.sports.map((sport, idx) => (
                  <AdminItemCard
                    key={sport.id}
                    idLabel={`${sport.date} · ${sport.title}`}
                    published={sport.published !== false}
                    onTogglePublish={() =>
                      updateDraft((d) => {
                        const next = [...d.sports];
                        next[idx] = { ...sport, published: !sport.published };
                        return { ...d, sports: next };
                      })
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        sports: d.sports.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <input
                        value={sport.title}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.sports];
                            next[idx] = { ...sport, title: e.target.value };
                            return { ...d, sports: next };
                          })
                        }
                        placeholder="Activity Title"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={sport.date}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.sports];
                            next[idx] = { ...sport, date: e.target.value };
                            return { ...d, sports: next };
                          })
                        }
                        placeholder="Date (MM/YYYY)"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs font-mono text-white"
                      />
                      <input
                        value={sport.achievements || ""}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.sports];
                            next[idx] = { ...sport, achievements: e.target.value };
                            return { ...d, sports: next };
                          })
                        }
                        placeholder="Achievements (optional)"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                    </div>

                    <textarea
                      rows={2}
                      value={sport.description}
                      onChange={(e) =>
                        updateDraft((d) => {
                          const next = [...d.sports];
                          next[idx] = { ...sport, description: e.target.value };
                          return { ...d, sports: next };
                        })
                      }
                      placeholder="Description"
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                    />

                    <AdminMediaEditor
                      photos={sport.photos}
                      videos={sport.videos || []}
                      onUpload={uploadMediaFile}
                      onChange={(photos, videos) =>
                        updateDraft((d) => {
                          const next = [...d.sports];
                          next[idx] = { ...sport, photos, videos };
                          return { ...d, sports: next };
                        })
                      }
                    />
                  </AdminItemCard>
                ))}
              </div>
            )}

            {/* ================= TAB: ROLES & AFFILIATIONS ================= */}
            {activeTab === "roles" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-display font-bold text-xl text-white">
                    Roles &amp; Affiliations ({draftData.rolesAndAffiliations.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((d) => ({
                        ...d,
                        rolesAndAffiliations: [
                          {
                            id: `role-${Date.now()}`,
                            organization: "Organization Name",
                            designation: "Advisor / POP / Board Role",
                            category: "Advisor Position",
                            description: "",
                            duration: "12/2026 – Present",
                            status: "Current",
                            location: "",
                            workplaceType: "",
                            logoUrl: "",
                            photos: [],
                            videos: [],
                            published: true,
                          },
                          ...d.rolesAndAffiliations,
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-techteal text-midnight text-xs font-bold uppercase"
                  >
                    <Plus className="w-4 h-4" /> Add Role / Affiliation
                  </button>
                </div>

                {draftData.rolesAndAffiliations.map((role, idx) => (
                  <AdminItemCard
                    key={role.id}
                    idLabel={`${role.organization} · ${role.designation}`}
                    published={role.published !== false}
                    onTogglePublish={() =>
                      updateDraft((d) => {
                        const next = [...d.rolesAndAffiliations];
                        next[idx] = { ...role, published: !role.published };
                        return { ...d, rolesAndAffiliations: next };
                      })
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        rolesAndAffiliations: d.rolesAndAffiliations.filter(
                          (_, i) => i !== idx
                        ),
                      }))
                    }
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <input
                        value={role.organization}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.rolesAndAffiliations];
                            next[idx] = { ...role, organization: e.target.value };
                            return { ...d, rolesAndAffiliations: next };
                          })
                        }
                        placeholder="Organization"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={role.designation}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.rolesAndAffiliations];
                            next[idx] = { ...role, designation: e.target.value };
                            return { ...d, rolesAndAffiliations: next };
                          })
                        }
                        placeholder="Designation"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <select
                        value={role.category}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.rolesAndAffiliations];
                            next[idx] = {
                              ...role,
                              category: e.target.value as AffiliationCategory,
                            };
                            return { ...d, rolesAndAffiliations: next };
                          })
                        }
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      >
                        {(
                          [
                            "POP Position",
                            "Advisor Position",
                            "Advisory Board",
                            "Academic Affiliation",
                            "Industry Affiliation",
                            "Other Position",
                          ] as AffiliationCategory[]
                        ).map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <div className="flex gap-2">
                        <input
                          value={role.duration}
                          onChange={(e) =>
                            updateDraft((d) => {
                              const next = [...d.rolesAndAffiliations];
                              next[idx] = { ...role, duration: e.target.value };
                              return { ...d, rolesAndAffiliations: next };
                            })
                          }
                          placeholder="MM/YYYY – Present"
                          className="flex-1 px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs font-mono text-white"
                        />
                        <select
                          value={role.status}
                          onChange={(e) =>
                            updateDraft((d) => {
                              const next = [...d.rolesAndAffiliations];
                              next[idx] = {
                                ...role,
                                status: e.target.value as "Current" | "Previous",
                              };
                              return { ...d, rolesAndAffiliations: next };
                            })
                          }
                          className="px-2 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                        >
                          <option value="Current">Current</option>
                          <option value="Previous">Previous</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <input
                        value={role.location || ""}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.rolesAndAffiliations];
                            next[idx] = { ...role, location: e.target.value };
                            return { ...d, rolesAndAffiliations: next };
                          })
                        }
                        placeholder="Location"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={role.workplaceType || ""}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.rolesAndAffiliations];
                            next[idx] = { ...role, workplaceType: e.target.value };
                            return { ...d, rolesAndAffiliations: next };
                          })
                        }
                        placeholder="Workplace Type (On-site / Hybrid)"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={role.logoUrl || ""}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.rolesAndAffiliations];
                            next[idx] = { ...role, logoUrl: e.target.value };
                            return { ...d, rolesAndAffiliations: next };
                          })
                        }
                        placeholder="Organization Logo URL (optional)"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                    </div>

                    <textarea
                      rows={2}
                      value={role.description}
                      onChange={(e) =>
                        updateDraft((d) => {
                          const next = [...d.rolesAndAffiliations];
                          next[idx] = { ...role, description: e.target.value };
                          return { ...d, rolesAndAffiliations: next };
                        })
                      }
                      placeholder="Role Description"
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                    />

                    <AdminMediaEditor
                      photos={role.photos || []}
                      videos={role.videos || []}
                      onUpload={uploadMediaFile}
                      onChange={(photos, videos) =>
                        updateDraft((d) => {
                          const next = [...d.rolesAndAffiliations];
                          next[idx] = { ...role, photos, videos };
                          return { ...d, rolesAndAffiliations: next };
                        })
                      }
                    />
                  </AdminItemCard>
                ))}
              </div>
            )}

            {/* ================= TAB: EXPERIENCE ================= */}
            {activeTab === "experience" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-display font-bold text-xl text-white">
                    Career Experience ({draftData.experience.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((d) => ({
                        ...d,
                        experience: [
                          {
                            id: `exp-${Date.now()}`,
                            title: "New Role",
                            company: "",
                            employmentType: "Full-time",
                            workplaceType: "On-site",
                            period: "12/2026 – Present",
                            duration: "",
                            location: "",
                            summary: "",
                            responsibilities: [],
                            skills: [],
                            photos: [],
                            videos: [],
                            published: true,
                          },
                          ...d.experience,
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-techteal text-midnight text-xs font-bold uppercase"
                  >
                    <Plus className="w-4 h-4" /> Add Role
                  </button>
                </div>

                {draftData.experience.map((exp, idx) => (
                  <AdminItemCard
                    key={exp.id}
                    idLabel={`${exp.company} · ${exp.title}`}
                    published={exp.published !== false}
                    onTogglePublish={() =>
                      updateDraft((d) => {
                        const next = [...d.experience];
                        next[idx] = { ...exp, published: !exp.published };
                        return { ...d, experience: next };
                      })
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        experience: d.experience.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <input
                        value={exp.company}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.experience];
                            next[idx] = { ...exp, company: e.target.value };
                            return { ...d, experience: next };
                          })
                        }
                        placeholder="Organization"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={exp.title}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.experience];
                            next[idx] = { ...exp, title: e.target.value };
                            return { ...d, experience: next };
                          })
                        }
                        placeholder="Designation"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={exp.period}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.experience];
                            next[idx] = { ...exp, period: e.target.value };
                            return { ...d, experience: next };
                          })
                        }
                        placeholder="MM/YYYY – Present"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs font-mono text-white"
                      />
                      <input
                        value={exp.location || ""}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.experience];
                            next[idx] = { ...exp, location: e.target.value };
                            return { ...d, experience: next };
                          })
                        }
                        placeholder="Location"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={exp.duration || ""}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.experience];
                            next[idx] = { ...exp, duration: e.target.value };
                            return { ...d, experience: next };
                          })
                        }
                        placeholder="Duration note"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <select
                        value={exp.workplaceType || "On-site"}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.experience];
                            next[idx] = {
                              ...exp,
                              workplaceType: e.target.value as
                                | "On-site"
                                | "Hybrid"
                                | "Remote",
                            };
                            return { ...d, experience: next };
                          })
                        }
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      >
                        <option value="On-site">On-site</option>
                        <option value="Hybrid">Hybrid</option>
                        <option value="Remote">Remote</option>
                      </select>
                    </div>

                    <textarea
                      rows={2}
                      value={exp.summary}
                      onChange={(e) =>
                        updateDraft((d) => {
                          const next = [...d.experience];
                          next[idx] = { ...exp, summary: e.target.value };
                          return { ...d, experience: next };
                        })
                      }
                      placeholder="Role Summary"
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <textarea
                        rows={3}
                        value={(exp.responsibilities || []).join("\n")}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.experience];
                            next[idx] = {
                              ...exp,
                              responsibilities: e.target.value.split("\n"),
                            };
                            return { ...d, experience: next };
                          })
                        }
                        placeholder="Responsibilities (one bullet per line)"
                        className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <textarea
                        rows={3}
                        value={(exp.skills || []).join(", ")}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.experience];
                            next[idx] = {
                              ...exp,
                              skills: e.target.value
                                .split(",")
                                .map((s) => s.trim())
                                .filter(Boolean),
                            };
                            return { ...d, experience: next };
                          })
                        }
                        placeholder="Skills (comma separated)"
                        className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                    </div>

                    <AdminMediaEditor
                      photos={exp.photos || []}
                      videos={exp.videos || []}
                      onUpload={uploadMediaFile}
                      onChange={(photos, videos) =>
                        updateDraft((d) => {
                          const next = [...d.experience];
                          next[idx] = { ...exp, photos, videos };
                          return { ...d, experience: next };
                        })
                      }
                    />
                  </AdminItemCard>
                ))}
              </div>
            )}

            {/* ================= TAB: EDUCATION ================= */}
            {activeTab === "education" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-display font-bold text-xl text-white">
                    Education ({draftData.education.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((d) => ({
                        ...d,
                        education: [
                          {
                            id: `edu-${Date.now()}`,
                            institution: "University / Institute",
                            qualification: "Degree / Program",
                            period: "01/2020 – 01/2022",
                            grade: "",
                            badge: "",
                            specialisation: [],
                            activities: [],
                            photos: [],
                            videos: [],
                            published: true,
                          },
                          ...d.education,
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-techteal text-midnight text-xs font-bold uppercase"
                  >
                    <Plus className="w-4 h-4" /> Add Education
                  </button>
                </div>

                {draftData.education.map((edu, idx) => (
                  <AdminItemCard
                    key={edu.id}
                    idLabel={`${edu.institution} · ${edu.qualification}`}
                    published={edu.published !== false}
                    onTogglePublish={() =>
                      updateDraft((d) => {
                        const next = [...d.education];
                        next[idx] = { ...edu, published: !edu.published };
                        return { ...d, education: next };
                      })
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        education: d.education.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <input
                        value={edu.institution}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.education];
                            next[idx] = { ...edu, institution: e.target.value };
                            return { ...d, education: next };
                          })
                        }
                        placeholder="Institution"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={edu.qualification}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.education];
                            next[idx] = { ...edu, qualification: e.target.value };
                            return { ...d, education: next };
                          })
                        }
                        placeholder="Qualification"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={edu.period}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.education];
                            next[idx] = { ...edu, period: e.target.value };
                            return { ...d, education: next };
                          })
                        }
                        placeholder="MM/YYYY – MM/YYYY"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs font-mono text-white"
                      />
                      <input
                        value={edu.grade}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.education];
                            next[idx] = { ...edu, grade: e.target.value };
                            return { ...d, education: next };
                          })
                        }
                        placeholder="Grade / Distinction"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={edu.badge || ""}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.education];
                            next[idx] = { ...edu, badge: e.target.value };
                            return { ...d, education: next };
                          })
                        }
                        placeholder="Badge Label"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={edu.logoUrl || ""}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.education];
                            next[idx] = { ...edu, logoUrl: e.target.value };
                            return { ...d, education: next };
                          })
                        }
                        placeholder="Logo URL (optional)"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        value={(edu.specialisation || []).join(", ")}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.education];
                            next[idx] = {
                              ...edu,
                              specialisation: e.target.value
                                .split(",")
                                .map((s) => s.trim())
                                .filter(Boolean),
                            };
                            return { ...d, education: next };
                          })
                        }
                        placeholder="Specialisations (comma separated)"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={(edu.activities || []).join(", ")}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.education];
                            next[idx] = {
                              ...edu,
                              activities: e.target.value
                                .split(",")
                                .map((s) => s.trim())
                                .filter(Boolean),
                            };
                            return { ...d, education: next };
                          })
                        }
                        placeholder="Activities / Honors (comma separated)"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                    </div>

                    <AdminMediaEditor
                      photos={edu.photos || []}
                      videos={edu.videos || []}
                      onUpload={uploadMediaFile}
                      onChange={(photos, videos) =>
                        updateDraft((d) => {
                          const next = [...d.education];
                          next[idx] = { ...edu, photos, videos };
                          return { ...d, education: next };
                        })
                      }
                    />
                  </AdminItemCard>
                ))}
              </div>
            )}

            {/* ================= TAB: PROJECTS ================= */}
            {activeTab === "projects" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-display font-bold text-xl text-white">
                    Engineering Projects ({draftData.projects.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((d) => ({
                        ...d,
                        projects: [
                          {
                            id: `proj-${Date.now()}`,
                            title: "New Engineering Project",
                            period: "12/2026 – Present",
                            organization: "",
                            status: "Active",
                            objective: "",
                            simulationEnvironment: "",
                            keyHighlights: [],
                            technologies: [],
                            photos: [],
                            videos: [],
                            published: true,
                          },
                          ...d.projects,
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-techteal text-midnight text-xs font-bold uppercase"
                  >
                    <Plus className="w-4 h-4" /> Add Project
                  </button>
                </div>

                {draftData.projects.map((proj, idx) => (
                  <AdminItemCard
                    key={proj.id}
                    idLabel={`${proj.organization} · ${proj.title}`}
                    published={proj.published !== false}
                    onTogglePublish={() =>
                      updateDraft((d) => {
                        const next = [...d.projects];
                        next[idx] = { ...proj, published: !proj.published };
                        return { ...d, projects: next };
                      })
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        projects: d.projects.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <input
                        value={proj.title}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.projects];
                            next[idx] = { ...proj, title: e.target.value };
                            return { ...d, projects: next };
                          })
                        }
                        placeholder="Project Title"
                        className="md:col-span-2 px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={proj.organization}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.projects];
                            next[idx] = { ...proj, organization: e.target.value };
                            return { ...d, projects: next };
                          })
                        }
                        placeholder="Organization"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={proj.period}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.projects];
                            next[idx] = { ...proj, period: e.target.value };
                            return { ...d, projects: next };
                          })
                        }
                        placeholder="MM/YYYY – Present"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs font-mono text-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        value={proj.status}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.projects];
                            next[idx] = { ...proj, status: e.target.value };
                            return { ...d, projects: next };
                          })
                        }
                        placeholder="Status Badge"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={proj.imageUrl || ""}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.projects];
                            next[idx] = { ...proj, imageUrl: e.target.value };
                            return { ...d, projects: next };
                          })
                        }
                        placeholder="Cover Photo URL"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                    </div>

                    <textarea
                      rows={2}
                      value={proj.objective}
                      onChange={(e) =>
                        updateDraft((d) => {
                          const next = [...d.projects];
                          next[idx] = { ...proj, objective: e.target.value };
                          return { ...d, projects: next };
                        })
                      }
                      placeholder="Core Objective"
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <textarea
                        rows={3}
                        value={(proj.keyHighlights || []).join("\n")}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.projects];
                            next[idx] = {
                              ...proj,
                              keyHighlights: e.target.value.split("\n"),
                            };
                            return { ...d, projects: next };
                          })
                        }
                        placeholder="Key Highlights (one per line)"
                        className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <textarea
                        rows={3}
                        value={(proj.technologies || []).join(", ")}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.projects];
                            next[idx] = {
                              ...proj,
                              technologies: e.target.value
                                .split(",")
                                .map((s) => s.trim())
                                .filter(Boolean),
                            };
                            return { ...d, projects: next };
                          })
                        }
                        placeholder="Technologies (comma separated)"
                        className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                    </div>

                    <AdminMediaEditor
                      photos={proj.photos || []}
                      videos={proj.videos || []}
                      onUpload={uploadMediaFile}
                      onChange={(photos, videos) =>
                        updateDraft((d) => {
                          const next = [...d.projects];
                          next[idx] = { ...proj, photos, videos };
                          return { ...d, projects: next };
                        })
                      }
                    />
                  </AdminItemCard>
                ))}
              </div>
            )}

            {/* ================= TAB: CERTIFICATIONS ================= */}
            {activeTab === "certifications" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-display font-bold text-xl text-white">
                    Certifications &amp; Licences ({draftData.certifications.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((d) => ({
                        ...d,
                        certifications: [
                          {
                            id: `cert-${Date.now()}`,
                            title: "New Certification",
                            issuingBody: "",
                            issueDate: "12/2026",
                            expiration: "No Expiration Date",
                            categories: [],
                            credentialId: "",
                            documentUrl: "",
                            photos: [],
                            videos: [],
                            published: true,
                          },
                          ...d.certifications,
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-techteal text-midnight text-xs font-bold uppercase"
                  >
                    <Plus className="w-4 h-4" /> Add Certification
                  </button>
                </div>

                {draftData.certifications.map((cert, idx) => (
                  <AdminItemCard
                    key={cert.id}
                    idLabel={`${cert.issueDate} · ${cert.title}`}
                    published={cert.published !== false}
                    onTogglePublish={() =>
                      updateDraft((d) => {
                        const next = [...d.certifications];
                        next[idx] = { ...cert, published: !cert.published };
                        return { ...d, certifications: next };
                      })
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        certifications: d.certifications.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <input
                        value={cert.title}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.certifications];
                            next[idx] = { ...cert, title: e.target.value };
                            return { ...d, certifications: next };
                          })
                        }
                        placeholder="Title"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={cert.issuingBody}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.certifications];
                            next[idx] = { ...cert, issuingBody: e.target.value };
                            return { ...d, certifications: next };
                          })
                        }
                        placeholder="Issuing Body"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={cert.issueDate}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.certifications];
                            next[idx] = { ...cert, issueDate: e.target.value };
                            return { ...d, certifications: next };
                          })
                        }
                        placeholder="MM/YYYY"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs font-mono text-white"
                      />
                      <input
                        value={cert.expiration}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.certifications];
                            next[idx] = { ...cert, expiration: e.target.value };
                            return { ...d, certifications: next };
                          })
                        }
                        placeholder="Validity / Expiration"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        value={cert.credentialId}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.certifications];
                            next[idx] = { ...cert, credentialId: e.target.value };
                            return { ...d, certifications: next };
                          })
                        }
                        placeholder="Credential ID"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs font-mono text-white"
                      />
                      <input
                        value={(cert.categories || []).join(", ")}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.certifications];
                            next[idx] = {
                              ...cert,
                              categories: e.target.value
                                .split(",")
                                .map((s) => s.trim())
                                .filter(Boolean),
                            };
                            return { ...d, certifications: next };
                          })
                        }
                        placeholder="Categories (comma separated)"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                    </div>

                    <AdminMediaEditor
                      photos={cert.photos || []}
                      videos={cert.videos || []}
                      onUpload={uploadMediaFile}
                      onChange={(photos, videos) =>
                        updateDraft((d) => {
                          const next = [...d.certifications];
                          next[idx] = { ...cert, photos, videos };
                          return { ...d, certifications: next };
                        })
                      }
                    />
                  </AdminItemCard>
                ))}
              </div>
            )}

            {/* ================= TAB: ACHIEVEMENTS ================= */}
            {activeTab === "achievements" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-display font-bold text-xl text-white">
                    Achievements &amp; Milestones ({draftData.achievements.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((d) => ({
                        ...d,
                        achievements: [
                          {
                            id: `ach-${Date.now()}`,
                            title: "New Achievement",
                            subtitle: "",
                            date: "12/2026",
                            details: "",
                            category: "Executive Leadership",
                            photos: [],
                            videos: [],
                            published: true,
                          },
                          ...d.achievements,
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-techteal text-midnight text-xs font-bold uppercase"
                  >
                    <Plus className="w-4 h-4" /> Add Achievement
                  </button>
                </div>

                {draftData.achievements.map((ach, idx) => (
                  <AdminItemCard
                    key={ach.id}
                    idLabel={`${ach.date} · ${ach.title}`}
                    published={ach.published !== false}
                    onTogglePublish={() =>
                      updateDraft((d) => {
                        const next = [...d.achievements];
                        next[idx] = { ...ach, published: !ach.published };
                        return { ...d, achievements: next };
                      })
                    }
                    onDelete={() =>
                      updateDraft((d) => ({
                        ...d,
                        achievements: d.achievements.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <input
                        value={ach.title}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.achievements];
                            next[idx] = { ...ach, title: e.target.value };
                            return { ...d, achievements: next };
                          })
                        }
                        placeholder="Title"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={ach.subtitle}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.achievements];
                            next[idx] = { ...ach, subtitle: e.target.value };
                            return { ...d, achievements: next };
                          })
                        }
                        placeholder="Subtitle"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={ach.category}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.achievements];
                            next[idx] = { ...ach, category: e.target.value };
                            return { ...d, achievements: next };
                          })
                        }
                        placeholder="Category"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                      />
                      <input
                        value={ach.date}
                        onChange={(e) =>
                          updateDraft((d) => {
                            const next = [...d.achievements];
                            next[idx] = { ...ach, date: e.target.value };
                            return { ...d, achievements: next };
                          })
                        }
                        placeholder="MM/YYYY"
                        className="px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs font-mono text-white"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={ach.details}
                      onChange={(e) =>
                        updateDraft((d) => {
                          const next = [...d.achievements];
                          next[idx] = { ...ach, details: e.target.value };
                          return { ...d, achievements: next };
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-xs text-white"
                    />
                    <AdminMediaEditor
                      photos={ach.photos || []}
                      videos={ach.videos || []}
                      onUpload={uploadMediaFile}
                      onChange={(photos, videos) =>
                        updateDraft((d) => {
                          const next = [...d.achievements];
                          next[idx] = { ...ach, photos, videos };
                          return { ...d, achievements: next };
                        })
                      }
                    />
                  </AdminItemCard>
                ))}
              </div>
            )}

            {/* ================= TAB: BOOKED APPOINTMENTS ================= */}
            {activeTab === "appointments" && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-xl text-white">
                  Booked Consultation Appointments ({appointments.length})
                </h2>

                {appointments.length === 0 ? (
                  <div className="p-10 rounded-2xl bg-deepblue border border-white/10 text-center text-sm text-secondarygrey">
                    No consultation slots booked yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {appointments.map((appt) => (
                      <div
                        key={appt.id}
                        className="p-5 rounded-2xl bg-deepblue border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-techteal">
                              {appt.id}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                                appt.status === "confirmed"
                                  ? "bg-techteal/15 text-techteal border-techteal/40"
                                  : "bg-rose-500/15 text-rose-300 border-rose-500/40"
                              }`}
                            >
                              {appt.status}
                            </span>
                            <span className="font-mono text-secondarygrey">
                              {new Date(appt.startTimeUtc).toLocaleString()}
                            </span>
                          </div>
                          <div className="text-sm font-bold text-white">
                            {appt.name} ({appt.email})
                          </div>
                          <div className="text-secondarygrey">
                            {appt.organization ? `${appt.organization} · ` : ""}
                            Purpose: {appt.purpose}
                          </div>
                        </div>

                        {appt.status === "confirmed" && (
                          <button
                            type="button"
                            onClick={() => handleCancelAppointment(appt.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-300 hover:bg-rose-500/25 text-xs font-bold uppercase shrink-0"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Cancel Slot</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ================= TAB: BOOKING RULES ================= */}
            {activeTab === "booking" && (
              <div className="p-6 rounded-2xl bg-deepblue border border-white/10 space-y-5 max-w-4xl">
                <h2 className="font-display font-bold text-xl text-white">
                  Calendar Working Hours &amp; Slot Configuration
                </h2>

                <div className="space-y-2 text-xs">
                  <div className="text-secondarygrey font-semibold">Working Days</div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { d: 0, label: "Sun" },
                      { d: 1, label: "Mon" },
                      { d: 2, label: "Tue" },
                      { d: 3, label: "Wed" },
                      { d: 4, label: "Thu" },
                      { d: 5, label: "Fri" },
                      { d: 6, label: "Sat" },
                    ].map(({ d, label }) => {
                      const active = draftData.bookingSettings.workingDays.includes(d);
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() =>
                            updateDraft((prev) => {
                              const current = prev.bookingSettings.workingDays;
                              const nextDays = active
                                ? current.filter((x) => x !== d)
                                : [...current, d].sort();
                              return {
                                ...prev,
                                bookingSettings: {
                                  ...prev.bookingSettings,
                                  workingDays: nextDays,
                                },
                              };
                            })
                          }
                          className={`px-3 py-1.5 rounded-lg font-bold border ${
                            active
                              ? "bg-techteal text-midnight border-techteal"
                              : "bg-midnight border-white/10 text-secondarygrey"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-secondarygrey mb-1.5">
                      Start Hour (24h, Host TZ)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={23}
                      value={draftData.bookingSettings.startHour}
                      onChange={(e) =>
                        updateDraft((d) => ({
                          ...d,
                          bookingSettings: {
                            ...d.bookingSettings,
                            startHour: Number(e.target.value),
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-secondarygrey mb-1.5">
                      End Hour (24h, Host TZ)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={24}
                      value={draftData.bookingSettings.endHour}
                      onChange={(e) =>
                        updateDraft((d) => ({
                          ...d,
                          bookingSettings: {
                            ...d.bookingSettings,
                            endHour: Number(e.target.value),
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-secondarygrey mb-1.5">
                      Slot Duration (Minutes)
                    </label>
                    <select
                      value={draftData.bookingSettings.slotDurationMinutes}
                      onChange={(e) =>
                        updateDraft((d) => ({
                          ...d,
                          bookingSettings: {
                            ...d.bookingSettings,
                            slotDurationMinutes: Number(e.target.value),
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-white"
                    >
                      <option value={15}>15 minutes</option>
                      <option value={30}>30 minutes</option>
                      <option value={45}>45 minutes</option>
                      <option value={60}>60 minutes</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-secondarygrey mb-1.5">
                      Buffer Between Slots (Minutes)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={60}
                      value={draftData.bookingSettings.bufferMinutes}
                      onChange={(e) =>
                        updateDraft((d) => ({
                          ...d,
                          bookingSettings: {
                            ...d.bookingSettings,
                            bufferMinutes: Number(e.target.value),
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-secondarygrey mb-1.5">
                      Host Timezone (IANA)
                    </label>
                    <input
                      value={draftData.bookingSettings.hostTimezone}
                      onChange={(e) =>
                        updateDraft((d) => ({
                          ...d,
                          bookingSettings: {
                            ...d.bookingSettings,
                            hostTimezone: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-secondarygrey mb-1.5">
                      Advance Booking Window (Days)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={180}
                      value={draftData.bookingSettings.advanceDays}
                      onChange={(e) =>
                        updateDraft((d) => ({
                          ...d,
                          bookingSettings: {
                            ...d.bookingSettings,
                            advanceDays: Number(e.target.value),
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ================= TAB: HERO & BRAND BIO ================= */}
            {activeTab === "brand" && (
              <div className="p-6 rounded-2xl bg-deepblue border border-white/10 space-y-4 max-w-4xl">
                <h2 className="font-display font-bold text-xl text-white">
                  Hero &amp; Profile Card Headline Overrides
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-secondarygrey mb-1.5">
                      Short Designation
                    </label>
                    <input
                      value={draftData.brandOverrides?.shortRole || ""}
                      onChange={(e) =>
                        updateDraft((d) => ({
                          ...d,
                          brandOverrides: {
                            ...(d.brandOverrides || {}),
                            shortRole: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-secondarygrey mb-1.5">
                      Current Organization
                    </label>
                    <input
                      value={draftData.brandOverrides?.currentOrganization || ""}
                      onChange={(e) =>
                        updateDraft((d) => ({
                          ...d,
                          brandOverrides: {
                            ...(d.brandOverrides || {}),
                            currentOrganization: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-secondarygrey mb-1.5">
                      Location Label
                    </label>
                    <input
                      value={draftData.brandOverrides?.currentLocation || ""}
                      onChange={(e) =>
                        updateDraft((d) => ({
                          ...d,
                          brandOverrides: {
                            ...(d.brandOverrides || {}),
                            currentLocation: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-white"
                    />
                  </div>
                </div>

                <div className="text-xs">
                  <label className="block text-secondarygrey mb-1.5">
                    Hero Introduction Paragraph
                  </label>
                  <textarea
                    rows={3}
                    value={draftData.brandOverrides?.bioIntro || ""}
                    onChange={(e) =>
                      updateDraft((d) => ({
                        ...d,
                        brandOverrides: {
                          ...(d.brandOverrides || {}),
                          bioIntro: e.target.value,
                        },
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-white"
                  />
                </div>

                <div className="text-xs">
                  <label className="block text-secondarygrey mb-1.5">
                    Profile Card Summary
                  </label>
                  <textarea
                    rows={2}
                    value={draftData.brandOverrides?.cardSummary || ""}
                    onChange={(e) =>
                      updateDraft((d) => ({
                        ...d,
                        brandOverrides: {
                          ...(d.brandOverrides || {}),
                          cardSummary: e.target.value,
                        },
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg bg-midnight border border-white/10 text-white"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
