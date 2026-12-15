"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Calendar,
  Clock,
  Globe,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  XCircle,
  ArrowRight,
  Download,
} from "lucide-react";
import { AppointmentBooking, BookingSettings } from "@/lib/cmsTypes";

interface TimeSlot {
  startTimeUtc: string;
  endTimeUtc: string;
  labelVisitorTz: string;
  labelHostTz: string;
  available: boolean;
}

const COMMON_TIMEZONES = [
  "Asia/Kolkata",
  "Asia/Singapore",
  "Asia/Dubai",
  "Europe/London",
  "Europe/Berlin",
  "America/New_York",
  "America/Los_Angeles",
  "UTC",
];

function getTodayYMD(tz: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  return parts;
}

export const BookingScheduler: React.FC = () => {
  const [mode, setMode] = useState<"book" | "manage">("book");
  const [visitorTz, setVisitorTz] = useState<string>("Asia/Kolkata");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [settings, setSettings] = useState<BookingSettings | null>(null);
  const [reason, setReason] = useState<string>("");
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [purpose, setPurpose] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    booking: AppointmentBooking;
    manageUrl: string;
    emailSent: boolean;
    emailError?: string;
    calendarSynced: boolean;
  } | null>(null);

  // Manage / Reschedule / Cancel state
  const [manageId, setManageId] = useState("");
  const [manageToken, setManageToken] = useState("");
  const [loadedBooking, setLoadedBooking] = useState<AppointmentBooking | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState("");
  const [rescheduleSlots, setRescheduleSlots] = useState<TimeSlot[]>([]);
  const [rescheduleSlot, setRescheduleSlot] = useState<TimeSlot | null>(null);
  const [manageLoading, setManageLoading] = useState(false);
  const [manageMessage, setManageMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const tz = detected || "Asia/Kolkata";
    setVisitorTz(tz);
    const today = getTodayYMD(tz);
    setSelectedDate(today);
    setRescheduleDate(today);

    // Check URL for bookingId & token
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const bId = params.get("bookingId");
      const bToken = params.get("token");
      if (bId && bToken) {
        setManageId(bId);
        setManageToken(bToken);
        setMode("manage");
      }
    }
  }, []);

  const timezoneOptions = Array.from(
    new Set([visitorTz, ...COMMON_TIMEZONES].filter(Boolean))
  );

  const fetchSlots = useCallback(
    async (dateStr: string, tzStr: string) => {
      if (!dateStr) return;
      setLoadingSlots(true);
      setErrorMsg(null);
      setSelectedSlot(null);
      try {
        const res = await fetch(
          `/api/bookings?date=${encodeURIComponent(dateStr)}&tz=${encodeURIComponent(
            tzStr
          )}`,
          { cache: "no-store" }
        );
        const json = await res.json();
        if (json.ok) {
          setSlots(json.slots || []);
          setSettings(json.settings || null);
          setReason(json.reason || "");
        } else {
          setErrorMsg(json.error || "Unable to fetch calendar availability.");
        }
      } catch {
        setErrorMsg("Unable to connect to scheduling service.");
      } finally {
        setLoadingSlots(false);
      }
    },
    []
  );

  useEffect(() => {
    if (selectedDate && visitorTz) {
      fetchSlots(selectedDate, visitorTz);
    }
  }, [selectedDate, visitorTz, fetchSlots]);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!selectedSlot) {
      setErrorMsg("Please select an available time slot.");
      return;
    }
    if (!name.trim() || !email.trim() || !purpose.trim()) {
      setErrorMsg("Name, email address, and meeting purpose are required.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          organization: organization.trim(),
          purpose: purpose.trim(),
          date: selectedDate,
          startTimeUtc: selectedSlot.startTimeUtc,
          visitorTimezone: visitorTz,
          website,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Could not complete booking.");
        await fetchSlots(selectedDate, visitorTz);
        return;
      }
      setConfirmedBooking({
        booking: json.booking,
        manageUrl: json.manageUrl,
        emailSent: json.emailSent,
        emailError: json.emailError,
        calendarSynced: json.calendarSynced,
      });
      await fetchSlots(selectedDate, visitorTz);
    } catch {
      setErrorMsg("Network error submitting appointment request.");
    } finally {
      setSubmitting(false);
    }
  };

  const downloadIcs = (b: AppointmentBooking) => {
    const fmt = (iso: string) =>
      new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const content = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Rabindra Sah//Booking//EN",
      "BEGIN:VEVENT",
      `UID:${b.id}@rabindrasah.com`,
      `DTSTAMP:${fmt(new Date().toISOString())}`,
      `DTSTART:${fmt(b.startTimeUtc)}`,
      `DTEND:${fmt(b.endTimeUtc)}`,
      `SUMMARY:Meeting with Rabindra Sah - ${b.purpose}`,
      `DESCRIPTION:${b.purpose}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rabindra-sah-${b.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleLookupBooking = useCallback(
    async (idArg?: string, tokenArg?: string) => {
      const targetId = (idArg ?? manageId).trim();
      const targetToken = (tokenArg ?? manageToken).trim();
      if (!targetId || !targetToken) return;
      setManageLoading(true);
      setManageMessage(null);
      try {
        const res = await fetch(
          `/api/bookings?id=${encodeURIComponent(targetId)}&token=${encodeURIComponent(
            targetToken
          )}`,
          { cache: "no-store" }
        );
        const json = await res.json();
        if (!res.ok || !json.ok) {
          setLoadedBooking(null);
          setManageMessage({
            type: "error",
            text: json.error || "Booking not found.",
          });
          return;
        }
        setLoadedBooking(json.booking);
      } catch {
        setManageMessage({ type: "error", text: "Failed to look up booking." });
      } finally {
        setManageLoading(false);
      }
    },
    [manageId, manageToken]
  );

  useEffect(() => {
    if (mode === "manage" && manageId && manageToken && !loadedBooking) {
      handleLookupBooking(manageId, manageToken);
    }
  }, [mode, manageId, manageToken, loadedBooking, handleLookupBooking]);

  useEffect(() => {
    if (mode === "manage" && loadedBooking && rescheduleDate) {
      fetch(
        `/api/bookings?date=${encodeURIComponent(
          rescheduleDate
        )}&tz=${encodeURIComponent(visitorTz)}&ignoreId=${encodeURIComponent(
          loadedBooking.id
        )}`,
        { cache: "no-store" }
      )
        .then((r) => r.json())
        .then((j) => {
          if (j.ok) setRescheduleSlots(j.slots || []);
        })
        .catch(() => {});
    }
  }, [mode, loadedBooking, rescheduleDate, visitorTz]);

  const handleReschedule = async () => {
    if (!loadedBooking || !rescheduleSlot) return;
    setManageLoading(true);
    setManageMessage(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: loadedBooking.id,
          token: manageToken,
          date: rescheduleDate,
          startTimeUtc: rescheduleSlot.startTimeUtc,
          visitorTimezone: visitorTz,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setManageMessage({
          type: "error",
          text: json.error || "Unable to reschedule slot.",
        });
        return;
      }
      setLoadedBooking(json.booking);
      setRescheduleSlot(null);
      setManageMessage({
        type: "success",
        text: "Appointment rescheduled successfully.",
      });
    } catch {
      setManageMessage({ type: "error", text: "Reschedule request failed." });
    } finally {
      setManageLoading(false);
    }
  };

  const handleCancelBooking = async () => {
    if (!loadedBooking) return;
    setManageLoading(true);
    setManageMessage(null);
    try {
      const res = await fetch(
        `/api/bookings?id=${encodeURIComponent(
          loadedBooking.id
        )}&token=${encodeURIComponent(manageToken)}`,
        { method: "DELETE" }
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setManageMessage({
          type: "error",
          text: json.error || "Unable to cancel appointment.",
        });
        return;
      }
      setLoadedBooking(json.booking);
      setManageMessage({
        type: "success",
        text: "Appointment cancelled and time slot released.",
      });
    } catch {
      setManageMessage({ type: "error", text: "Cancellation failed." });
    } finally {
      setManageLoading(false);
    }
  };

  const minDate = getTodayYMD(visitorTz || "Asia/Kolkata");

  return (
    <div className="space-y-6">
      {/* Sub-navigation: New Booking vs Reschedule/Cancel */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="inline-flex p-1 rounded-xl bg-midnight border border-white/10 gap-1">
          <button
            type="button"
            onClick={() => setMode("book")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              mode === "book"
                ? "bg-techteal text-midnight"
                : "text-secondarygrey hover:text-white"
            }`}
          >
            Book New Slot
          </button>
          <button
            type="button"
            onClick={() => setMode("manage")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              mode === "manage"
                ? "bg-techteal text-midnight"
                : "text-secondarygrey hover:text-white"
            }`}
          >
            Reschedule / Cancel
          </button>
        </div>

        {/* Timezone Selector */}
        <div className="flex items-center gap-2 text-xs">
          <Globe className="w-3.5 h-3.5 text-techteal" />
          <select
            value={visitorTz}
            onChange={(e) => setVisitorTz(e.target.value)}
            aria-label="Select your timezone"
            className="px-3 py-1.5 rounded-lg bg-midnight border border-white/10 text-xs text-white focus:outline-none focus:border-techteal"
          >
            {timezoneOptions.map((tz) => (
              <option key={tz} value={tz} className="bg-midnight text-white">
                {tz}
              </option>
            ))}
          </select>
        </div>
      </div>

      {mode === "book" ? (
        confirmedBooking ? (
          <div className="p-6 sm:p-8 rounded-2xl bg-midnight/90 border border-techteal/35 space-y-5 animate-in fade-in duration-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-techteal/20 text-techteal flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-white">
                  Appointment Confirmed — {confirmedBooking.booking.id}
                </h4>
                <p className="text-xs text-secondarygrey">
                  {new Intl.DateTimeFormat("en-US", {
                    timeZone: visitorTz,
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                    timeZoneName: "short",
                  }).format(new Date(confirmedBooking.booking.startTimeUtc))}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-deepblue border border-white/10 text-xs space-y-1.5 text-secondarygrey">
              <div>
                <strong className="text-white">Participant:</strong>{" "}
                {confirmedBooking.booking.name} ({confirmedBooking.booking.email})
              </div>
              <div>
                <strong className="text-white">Purpose:</strong>{" "}
                {confirmedBooking.booking.purpose}
              </div>
              <div>
                <strong className="text-white">Management Token:</strong>{" "}
                <code className="text-techteal">{confirmedBooking.booking.token}</code>
              </div>
              <div>
                <strong className="text-white">Email Notification:</strong>{" "}
                {confirmedBooking.emailSent
                  ? "Confirmation email & calendar invite sent."
                  : `Saved in calendar queue (${confirmedBooking.emailError || "SMTP not configured"}).`}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => downloadIcs(confirmedBooking.booking)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-techteal text-midnight font-bold text-xs uppercase tracking-wider hover:opacity-95"
              >
                <Download className="w-4 h-4" />
                <span>Download .ICS Invite</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setManageId(confirmedBooking.booking.id);
                  setManageToken(confirmedBooking.booking.token);
                  setLoadedBooking(confirmedBooking.booking);
                  setMode("manage");
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reschedule or Cancel</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setConfirmedBooking(null);
                  setPurpose("");
                }}
                className="px-4 py-2.5 rounded-xl border border-white/10 text-xs text-secondarygrey hover:text-white"
              >
                Book Another Slot
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleBook} className="space-y-5">
            {/* Honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            {/* Date & Available Slots */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-2">
                  Select Date *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-techteal absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    min={minDate}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-midnight/80 border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-techteal/50"
                  />
                </div>
                {settings && (
                  <p className="text-[11px] text-secondarygrey/70 mt-2">
                    Working hours: {settings.startHour}:00–{settings.endHour}:00 (
                    {settings.hostTimezone}) · {settings.slotDurationMinutes} min session
                  </p>
                )}
              </div>

              <div className="md:col-span-7">
                <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-2">
                  Available Time Slots ({visitorTz}) *
                </label>

                {loadingSlots ? (
                  <div className="py-6 flex items-center justify-center gap-2 text-xs text-secondarygrey bg-midnight/60 rounded-xl border border-white/10">
                    <Loader2 className="w-4 h-4 animate-spin text-techteal" />
                    <span>Checking live availability...</span>
                  </div>
                ) : slots.length === 0 ? (
                  <div className="p-4 rounded-xl bg-midnight/60 border border-white/10 text-xs text-secondarygrey">
                    {reason || "No available slots on this date. Please pick a working weekday."}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
                    {slots.map((slot) => {
                      const active = selectedSlot?.startTimeUtc === slot.startTimeUtc;
                      return (
                        <button
                          key={slot.startTimeUtc}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedSlot(slot)}
                          className={`px-2.5 py-2 rounded-lg text-xs font-mono font-medium border transition-all flex items-center justify-center gap-1 ${
                            !slot.available
                              ? "bg-midnight/30 border-white/5 text-secondarygrey/30 line-through cursor-not-allowed"
                              : active
                              ? "bg-techteal text-midnight border-techteal font-bold shadow-glow-teal"
                              : "bg-midnight/80 border-white/15 text-white hover:border-techteal/60"
                          }`}
                        >
                          <Clock className="w-3 h-3 shrink-0" />
                          <span>{slot.labelVisitorTz}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Attendee Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-midnight/80 border border-white/10 text-sm text-white focus:outline-none focus:border-techteal"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-midnight/80 border border-white/10 text-sm text-white focus:outline-none focus:border-techteal"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-1.5">
                  Organization
                </label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Company / Institution (Optional)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-midnight/80 border border-white/10 text-sm text-white focus:outline-none focus:border-techteal"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-1.5">
                  Purpose of Meeting *
                </label>
                <input
                  type="text"
                  required
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="e.g. Maritime Digitalization Advisory / Keynote"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-midnight/80 border border-white/10 text-sm text-white focus:outline-none focus:border-techteal"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || !selectedSlot}
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-ocean via-techteal to-techteal text-midnight font-bold text-xs uppercase tracking-wider shadow-glow-teal hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Confirming Slot...</span>
                </>
              ) : (
                <>
                  <span>Confirm Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )
      ) : (
        /* Manage / Reschedule / Cancel Booking Tab */
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-4">
              <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-1.5">
                Booking Reference ID
              </label>
              <input
                type="text"
                value={manageId}
                onChange={(e) => setManageId(e.target.value)}
                placeholder="e.g. RS-1A2B3C"
                className="w-full px-3.5 py-2.5 rounded-xl bg-midnight/80 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-techteal"
              />
            </div>

            <div className="sm:col-span-5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-secondarygrey mb-1.5">
                Management Token
              </label>
              <input
                type="text"
                value={manageToken}
                onChange={(e) => setManageToken(e.target.value)}
                placeholder="Paste token from confirmation email"
                className="w-full px-3.5 py-2.5 rounded-xl bg-midnight/80 border border-white/10 text-xs font-mono text-white focus:outline-none focus:border-techteal"
              />
            </div>

            <div className="sm:col-span-3">
              <button
                type="button"
                onClick={() => handleLookupBooking()}
                disabled={manageLoading}
                className="w-full py-2.5 rounded-xl bg-ocean hover:bg-ocean-light text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                {manageLoading ? "Loading..." : "Find Booking"}
              </button>
            </div>
          </div>

          {manageMessage && (
            <div
              className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
                manageMessage.type === "success"
                  ? "bg-techteal/10 border-techteal/30 text-techteal"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-300"
              }`}
            >
              {manageMessage.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{manageMessage.text}</span>
            </div>
          )}

          {loadedBooking && (
            <div className="p-5 rounded-2xl bg-midnight/80 border border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <div className="text-sm font-bold text-white">
                    {loadedBooking.id} — {loadedBooking.purpose}
                  </div>
                  <div className="text-xs text-secondarygrey mt-0.5">
                    {new Intl.DateTimeFormat("en-US", {
                      timeZone: visitorTz,
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                      timeZoneName: "short",
                    }).format(new Date(loadedBooking.startTimeUtc))}
                  </div>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                    loadedBooking.status === "confirmed"
                      ? "bg-techteal/15 text-techteal border-techteal/40"
                      : "bg-rose-500/15 text-rose-400 border-rose-500/40"
                  }`}
                >
                  {loadedBooking.status}
                </span>
              </div>

              {loadedBooking.status === "confirmed" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
                    <div className="sm:col-span-5">
                      <label className="block text-[11px] font-semibold uppercase text-secondarygrey mb-1.5">
                        New Date for Reschedule
                      </label>
                      <input
                        type="date"
                        min={minDate}
                        value={rescheduleDate}
                        onChange={(e) => setRescheduleDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-deepblue border border-white/10 text-xs text-white"
                      />
                    </div>

                    <div className="sm:col-span-7">
                      <label className="block text-[11px] font-semibold uppercase text-secondarygrey mb-1.5">
                        Select New Open Slot
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-32 overflow-y-auto">
                        {rescheduleSlots.map((slot) => (
                          <button
                            key={slot.startTimeUtc}
                            type="button"
                            disabled={!slot.available}
                            onClick={() => setRescheduleSlot(slot)}
                            className={`px-2 py-1.5 rounded-lg text-[11px] font-mono border ${
                              !slot.available
                                ? "opacity-30 line-through border-white/5 cursor-not-allowed"
                                : rescheduleSlot?.startTimeUtc === slot.startTimeUtc
                                ? "bg-techteal text-midnight border-techteal font-bold"
                                : "bg-deepblue border-white/10 text-white hover:border-techteal"
                            }`}
                          >
                            {slot.labelVisitorTz}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      disabled={!rescheduleSlot || manageLoading}
                      onClick={handleReschedule}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-techteal text-midnight text-xs font-bold uppercase disabled:opacity-50"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Confirm Reschedule</span>
                    </button>

                    <button
                      type="button"
                      disabled={manageLoading}
                      onClick={handleCancelBooking}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-500/25 text-xs font-bold uppercase"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Cancel Appointment</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
