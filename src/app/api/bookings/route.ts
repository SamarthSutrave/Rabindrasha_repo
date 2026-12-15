import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/storage";
import { getDefaultCmsDatabase } from "@/data/profileData";
import {
  AppointmentBooking,
  BookingSettings,
  CmsDatabase,
} from "@/lib/cmsTypes";
import {
  createGoogleCalendarEvent,
  deleteGoogleCalendarEvent,
  generateICS,
  getGoogleBusyIntervals,
  isGoogleCalendarConfigured,
  updateGoogleCalendarEvent,
} from "@/lib/googleCalendar";
import {
  getRecipientEmail,
  isEmailServiceConfigured,
  sendEmail,
} from "@/lib/mailer";
import { isRequestAuthenticated } from "@/lib/auth";

const BOOKINGS_KEY = "bookings";
const CMS_KEY = "cms";

async function getBookingSettings(): Promise<BookingSettings> {
  const cms = await readStore<CmsDatabase>(CMS_KEY, getDefaultCmsDatabase());
  return cms.bookingSettings || getDefaultCmsDatabase().bookingSettings;
}

async function getAllBookings(): Promise<AppointmentBooking[]> {
  return readStore<AppointmentBooking[]>(BOOKINGS_KEY, []);
}

async function saveAllBookings(list: AppointmentBooking[]): Promise<void> {
  await writeStore(BOOKINGS_KEY, list);
}

/**
 * Converts a local date (YYYY-MM-DD) + hour/minute in a given IANA timezone into a UTC Date.
 */
function zonedTimeToUtc(dateStr: string, hour: number, minute: number, timeZone: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  const utcGuess = new Date(Date.UTC(y, m - 1, d, hour, minute, 0));
  const tzDate = new Date(
    utcGuess.toLocaleString("en-US", { timeZone })
  );
  const offsetMs = utcGuess.getTime() - tzDate.getTime();
  return new Date(utcGuess.getTime() + offsetMs);
}

function getDayOfWeekInTz(dateStr: string, timeZone: string): number {
  const noonUtc = zonedTimeToUtc(dateStr, 12, 0, timeZone);
  const weekdayStr = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
  }).format(noonUtc);
  const map: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  return map[weekdayStr] ?? 1;
}

function formatSlotTime(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(iso));
}

function formatFullDateTime(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZoneName: "short",
  }).format(new Date(iso));
}

function overlaps(
  aStart: number,
  aEnd: number,
  bStart: number,
  bEnd: number
): boolean {
  return aStart < bEnd && aEnd > bStart;
}

async function computeSlotsForDate(
  dateStr: string,
  visitorTz: string,
  ignoreBookingId?: string
) {
  const settings = await getBookingSettings();
  const hostTz = settings.hostTimezone || "Asia/Kolkata";
  const dow = getDayOfWeekInTz(dateStr, hostTz);

  if (!settings.workingDays.includes(dow)) {
    return { settings, slots: [], reason: "Non-working day" };
  }

  const dayStart = zonedTimeToUtc(dateStr, settings.startHour, 0, hostTz);
  const dayEnd = zonedTimeToUtc(dateStr, settings.endHour, 0, hostTz);

  // Prevent bookings beyond advanceDays or in the past
  const nowMs = Date.now();
  const maxAdvanceMs = nowMs + settings.advanceDays * 24 * 60 * 60 * 1000;
  if (dayEnd.getTime() <= nowMs) {
    return { settings, slots: [], reason: "Past date" };
  }
  if (dayStart.getTime() > maxAdvanceMs) {
    return { settings, slots: [], reason: "Exceeds advance booking window" };
  }

  const bookings = (await getAllBookings()).filter(
    (b) => b.status === "confirmed" && b.id !== ignoreBookingId
  );

  const googleBusy = await getGoogleBusyIntervals(
    dayStart.toISOString(),
    dayEnd.toISOString()
  );

  const stepMs = (settings.slotDurationMinutes + settings.bufferMinutes) * 60 * 1000;
  const durationMs = settings.slotDurationMinutes * 60 * 1000;

  const slots: Array<{
    startTimeUtc: string;
    endTimeUtc: string;
    labelVisitorTz: string;
    labelHostTz: string;
    available: boolean;
  }> = [];

  for (
    let cursor = dayStart.getTime();
    cursor + durationMs <= dayEnd.getTime();
    cursor += stepMs
  ) {
    const endMs = cursor + durationMs;
    const isPast = cursor <= nowMs + 15 * 60 * 1000; // minimum 15 min lead
    const hitsLocalBooking = bookings.some((b) =>
      overlaps(
        cursor,
        endMs,
        new Date(b.startTimeUtc).getTime(),
        new Date(b.endTimeUtc).getTime()
      )
    );
    const hitsGoogleBusy = googleBusy.some((busy) =>
      overlaps(
        cursor,
        endMs,
        new Date(busy.start).getTime(),
        new Date(busy.end).getTime()
      )
    );

    const startIso = new Date(cursor).toISOString();
    const endIso = new Date(endMs).toISOString();

    slots.push({
      startTimeUtc: startIso,
      endTimeUtc: endIso,
      labelVisitorTz: formatSlotTime(startIso, visitorTz),
      labelHostTz: formatSlotTime(startIso, hostTz),
      available: !isPast && !hitsLocalBooking && !hitsGoogleBusy,
    });
  }

  return { settings, slots };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const listAll = searchParams.get("all") === "1";

    if (listAll) {
      if (!isRequestAuthenticated()) {
        return NextResponse.json(
          { ok: false, error: "Unauthorized" },
          { status: 401 }
        );
      }
      const bookings = await getAllBookings();
      bookings.sort(
        (a, b) =>
          new Date(b.startTimeUtc).getTime() -
          new Date(a.startTimeUtc).getTime()
      );
      return NextResponse.json({ ok: true, bookings });
    }

    const id = searchParams.get("id");
    const token = searchParams.get("token");

    if (id && token) {
      const bookings = await getAllBookings();
      const booking = bookings.find(
        (b) => b.id === id && b.token === token
      );
      if (!booking) {
        return NextResponse.json(
          { ok: false, error: "Booking reference or management token not found." },
          { status: 404 }
        );
      }
      return NextResponse.json({
        ok: true,
        booking,
        calendarConfigured: isGoogleCalendarConfigured(),
        emailConfigured: isEmailServiceConfigured(),
      });
    }

    const date = searchParams.get("date");
    const visitorTz = searchParams.get("tz") || "Asia/Kolkata";
    const ignoreBookingId = searchParams.get("ignoreId") || undefined;

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      const settings = await getBookingSettings();
      return NextResponse.json({
        ok: true,
        settings,
        calendarConfigured: isGoogleCalendarConfigured(),
        emailConfigured: isEmailServiceConfigured(),
      });
    }

    const { settings, slots, reason } = await computeSlotsForDate(
      date,
      visitorTz,
      ignoreBookingId
    );

    return NextResponse.json({
      ok: true,
      date,
      visitorTimezone: visitorTz,
      settings,
      slots,
      reason,
      calendarConfigured: isGoogleCalendarConfigured(),
      emailConfigured: isEmailServiceConfigured(),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to load availability" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      organization?: string;
      purpose?: string;
      date?: string;
      startTimeUtc?: string;
      visitorTimezone?: string;
      website?: string;
    };

    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: false, error: "Invalid submission" }, { status: 400 });
    }

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const organization = (body.organization || "").trim();
    const purpose = (body.purpose || "").trim();
    const date = (body.date || "").trim();
    const startTimeUtc = (body.startTimeUtc || "").trim();
    const visitorTimezone = (body.visitorTimezone || "Asia/Kolkata").trim();

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !purpose || !date || !startTimeUtc) {
      return NextResponse.json(
        { ok: false, error: "Please complete name, valid email, date, time slot, and meeting purpose." },
        { status: 400 }
      );
    }

    const startMs = new Date(startTimeUtc).getTime();
    if (!Number.isFinite(startMs) || startMs <= Date.now()) {
      return NextResponse.json(
        { ok: false, error: "Cannot book a date or time slot in the past." },
        { status: 400 }
      );
    }

    // Recompute slots server-side to guarantee no double booking
    const { settings, slots } = await computeSlotsForDate(date, visitorTimezone);
    const matchingSlot = slots.find(
      (s) => s.startTimeUtc === new Date(startMs).toISOString()
    );

    if (!matchingSlot || !matchingSlot.available) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "This time slot is no longer available. Please select another open slot.",
        },
        { status: 409 }
      );
    }

    const id = `RS-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const token = crypto.randomBytes(16).toString("hex");
    const endTimeUtc = matchingSlot.endTimeUtc;

    // Optional Google Calendar event creation
    let googleEventId: string | undefined;
    if (isGoogleCalendarConfigured()) {
      const gcalRes = await createGoogleCalendarEvent({
        summary: `Consultation: ${name}${organization ? ` (${organization})` : ""} & Rabindra Sah`,
        description: `Purpose: ${purpose}\nReference ID: ${id}`,
        startIso: matchingSlot.startTimeUtc,
        endIso: endTimeUtc,
        attendeeEmail: email,
        attendeeName: name,
      });
      if (gcalRes.ok) {
        googleEventId = gcalRes.eventId;
      }
    }

    const booking: AppointmentBooking = {
      id,
      token,
      name,
      email,
      organization,
      purpose,
      date,
      startTimeUtc: matchingSlot.startTimeUtc,
      endTimeUtc,
      visitorTimezone,
      status: "confirmed",
      googleEventId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const existing = await getAllBookings();
    existing.push(booking);
    await saveAllBookings(existing);

    const hostEmail = getRecipientEmail() || "appointments@rabindrasah.com";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rabindrasah.com";
    const manageUrl = `${siteUrl}/contact?bookingId=${encodeURIComponent(id)}&token=${encodeURIComponent(token)}`;
    const visitorTimeFormatted = formatFullDateTime(booking.startTimeUtc, visitorTimezone);
    const hostTimeFormatted = formatFullDateTime(booking.startTimeUtc, settings.hostTimezone);

    const icsContent = generateICS({
      uid: id,
      title: `Meeting with Rabindra Sah — ${purpose}`,
      description: `Purpose: ${purpose}\\nReference: ${id}\\nManage/Reschedule: ${manageUrl}`,
      startIso: booking.startTimeUtc,
      endIso: booking.endTimeUtc,
      organizerEmail: hostEmail,
      attendeeEmail: email,
      attendeeName: name,
      status: "CONFIRMED",
    });

    let emailSent = false;
    let emailError: string | undefined;

    if (isEmailServiceConfigured()) {
      const recipientList = getRecipientEmail() ? [email, getRecipientEmail()!] : [email];
      const mailRes = await sendEmail({
        to: recipientList,
        replyTo: getRecipientEmail() || undefined,
        subject: `Appointment Confirmed [${id}]: Rabindra Sah & ${name}`,
        text: [
          `Your consultation with Rabindra Sah is confirmed.`,
          `Reference ID: ${id}`,
          `When (Your Timezone): ${visitorTimeFormatted}`,
          `When (Host Timezone): ${hostTimeFormatted}`,
          `Purpose: ${purpose}`,
          `Manage, Reschedule, or Cancel: ${manageUrl}`,
        ].join("\n"),
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; background: #101C33; color: #F5F7FA; padding: 28px; border-radius: 12px; border: 1px solid #1C375C;">
            <h2 style="color: #20B7B0; margin: 0 0 10px;">Appointment Confirmed</h2>
            <p style="color: #AEBBCB; font-size: 13px;">Reference ID: <strong style="color:#fff;">${id}</strong></p>
            <div style="background: #142944; padding: 16px; border-radius: 8px; margin: 18px 0;">
              <p style="margin: 6px 0;"><strong>Participant:</strong> ${name} (${email})</p>
              <p style="margin: 6px 0;"><strong>Your Time:</strong> ${visitorTimeFormatted}</p>
              <p style="margin: 6px 0;"><strong>Host Time (${settings.hostTimezone}):</strong> ${hostTimeFormatted}</p>
              <p style="margin: 6px 0;"><strong>Agenda / Purpose:</strong> ${purpose}</p>
            </div>
            <p style="font-size: 13px; color: #AEBBCB;">
              Need to reschedule or cancel? Use your private management link:<br/>
              <a href="${manageUrl}" style="color: #20B7B0;">${manageUrl}</a>
            </p>
          </div>
        `,
        attachments: [
          {
            filename: `rabindra-sah-${id}.ics`,
            content: icsContent,
            contentType: "text/calendar; method=REQUEST",
          },
        ],
      });
      emailSent = mailRes.ok;
      emailError = mailRes.error;
    } else {
      emailError = "Email server credentials not configured.";
    }

    return NextResponse.json({
      ok: true,
      booking,
      manageUrl,
      emailSent,
      emailError,
      calendarSynced: Boolean(googleEventId),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Booking failed" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      id?: string;
      token?: string;
      date?: string;
      startTimeUtc?: string;
      visitorTimezone?: string;
    };

    const bookings = await getAllBookings();
    const idx = bookings.findIndex(
      (b) => b.id === body.id && b.token === body.token && b.status === "confirmed"
    );
    if (idx === -1) {
      return NextResponse.json(
        { ok: false, error: "Active booking not found for provided reference and token." },
        { status: 404 }
      );
    }

    const date = (body.date || "").trim();
    const startTimeUtc = (body.startTimeUtc || "").trim();
    const visitorTimezone = body.visitorTimezone || bookings[idx].visitorTimezone;

    if (!date || !startTimeUtc || new Date(startTimeUtc).getTime() <= Date.now()) {
      return NextResponse.json(
        { ok: false, error: "Please select a valid future date and time slot." },
        { status: 400 }
      );
    }

    const { settings, slots } = await computeSlotsForDate(
      date,
      visitorTimezone,
      bookings[idx].id
    );
    const targetIso = new Date(startTimeUtc).toISOString();
    const matchingSlot = slots.find((s) => s.startTimeUtc === targetIso);
    if (!matchingSlot || !matchingSlot.available) {
      return NextResponse.json(
        { ok: false, error: "Selected reschedule slot is no longer available." },
        { status: 409 }
      );
    }

    bookings[idx] = {
      ...bookings[idx],
      date,
      startTimeUtc: matchingSlot.startTimeUtc,
      endTimeUtc: matchingSlot.endTimeUtc,
      visitorTimezone,
      updatedAt: new Date().toISOString(),
    };
    await saveAllBookings(bookings);

    if (bookings[idx].googleEventId) {
      await updateGoogleCalendarEvent(
        bookings[idx].googleEventId!,
        bookings[idx].startTimeUtc,
        bookings[idx].endTimeUtc
      );
    }

    let emailSent = false;
    if (isEmailServiceConfigured()) {
      const hostEmail = getRecipientEmail() || "appointments@rabindrasah.com";
      const to = getRecipientEmail()
        ? [bookings[idx].email, getRecipientEmail()!]
        : [bookings[idx].email];
      const mailRes = await sendEmail({
        to,
        subject: `Appointment Rescheduled [${bookings[idx].id}]: Rabindra Sah`,
        text: `Your meeting [${bookings[idx].id}] has been rescheduled to ${formatFullDateTime(
          bookings[idx].startTimeUtc,
          visitorTimezone
        )} (${settings.hostTimezone}: ${formatFullDateTime(
          bookings[idx].startTimeUtc,
          settings.hostTimezone
        )}).`,
        html: `<p>Your meeting <strong>${bookings[idx].id}</strong> has been rescheduled to <strong>${formatFullDateTime(
          bookings[idx].startTimeUtc,
          visitorTimezone
        )}</strong>.</p>`,
        attachments: [
          {
            filename: `rabindra-sah-${bookings[idx].id}.ics`,
            content: generateICS({
              uid: bookings[idx].id,
              title: `Rescheduled Meeting with Rabindra Sah — ${bookings[idx].purpose}`,
              description: bookings[idx].purpose,
              startIso: bookings[idx].startTimeUtc,
              endIso: bookings[idx].endTimeUtc,
              organizerEmail: hostEmail,
              attendeeEmail: bookings[idx].email,
              attendeeName: bookings[idx].name,
              status: "CONFIRMED",
            }),
            contentType: "text/calendar; method=REQUEST",
          },
        ],
      });
      emailSent = mailRes.ok;
    }

    return NextResponse.json({
      ok: true,
      booking: bookings[idx],
      emailSent,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Reschedule failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const token = searchParams.get("token");
    const isAdmin = isRequestAuthenticated();

    if (!id || (!token && !isAdmin)) {
      return NextResponse.json(
        { ok: false, error: "Booking ID and management token are required." },
        { status: 400 }
      );
    }

    const bookings = await getAllBookings();
    const idx = bookings.findIndex((b) =>
      isAdmin ? b.id === id : b.id === id && b.token === token
    );
    if (idx === -1) {
      return NextResponse.json(
        { ok: false, error: "Booking not found." },
        { status: 404 }
      );
    }

    bookings[idx] = {
      ...bookings[idx],
      status: "cancelled",
      updatedAt: new Date().toISOString(),
    };
    await saveAllBookings(bookings);

    if (bookings[idx].googleEventId) {
      await deleteGoogleCalendarEvent(bookings[idx].googleEventId!);
    }

    if (isEmailServiceConfigured()) {
      const to = getRecipientEmail()
        ? [bookings[idx].email, getRecipientEmail()!]
        : [bookings[idx].email];
      await sendEmail({
        to,
        subject: `Appointment Cancelled [${bookings[idx].id}]: Rabindra Sah`,
        text: `Appointment ${bookings[idx].id} scheduled for ${bookings[idx].date} has been cancelled.`,
        html: `<p>Appointment <strong>${bookings[idx].id}</strong> has been cancelled and the time slot has been released.</p>`,
      });
    }

    return NextResponse.json({ ok: true, booking: bookings[idx] });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Cancellation failed" },
      { status: 500 }
    );
  }
}
