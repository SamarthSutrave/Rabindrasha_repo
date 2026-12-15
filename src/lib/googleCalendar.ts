import crypto from "crypto";

export interface BusyInterval {
  start: string;
  end: string;
}

export function isGoogleCalendarConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CALENDAR_ID &&
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_PRIVATE_KEY
  );
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getGoogleAccessToken(): Promise<string> {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const rawKey = process.env.GOOGLE_PRIVATE_KEY;
  if (!clientEmail || !rawKey) {
    throw new Error("Google Calendar service account credentials not configured");
  }

  const privateKey = rawKey.replace(/\\n/g, "\n");
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/calendar",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  );

  const signatureInput = `${header}.${claim}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signatureInput);
  const signature = base64UrlEncode(signer.sign(privateKey));
  const jwt = `${signatureInput}.${signature}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text();
    throw new Error(`Google OAuth token exchange failed: ${errText}`);
  }

  const tokenJson = (await tokenRes.json()) as { access_token: string };
  return tokenJson.access_token;
}

export async function getGoogleBusyIntervals(
  timeMinIso: string,
  timeMaxIso: string
): Promise<BusyInterval[]> {
  if (!isGoogleCalendarConfigured()) return [];
  const calendarId = process.env.GOOGLE_CALENDAR_ID!;
  try {
    const accessToken = await getGoogleAccessToken();
    const res = await fetch("https://www.googleapis.com/calendar/v3/freeBusy", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        timeMin: timeMinIso,
        timeMax: timeMaxIso,
        items: [{ id: calendarId }],
      }),
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = (await res.json()) as {
      calendars?: Record<string, { busy?: BusyInterval[] }>;
    };
    return data.calendars?.[calendarId]?.busy || [];
  } catch {
    return [];
  }
}

export async function createGoogleCalendarEvent(params: {
  summary: string;
  description: string;
  startIso: string;
  endIso: string;
  attendeeEmail: string;
  attendeeName: string;
}): Promise<{ ok: boolean; eventId?: string; error?: string }> {
  if (!isGoogleCalendarConfigured()) {
    return { ok: false, error: "Google Calendar not configured" };
  }
  const calendarId = process.env.GOOGLE_CALENDAR_ID!;
  try {
    const accessToken = await getGoogleAccessToken();
    const res = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          summary: params.summary,
          description: `${params.description}\n\nAttendee: ${params.attendeeName} (${params.attendeeEmail})`,
          start: { dateTime: params.startIso },
          end: { dateTime: params.endIso },
        }),
      }
    );
    const data = (await res.json()) as { id?: string; error?: { message?: string } };
    if (!res.ok) {
      return { ok: false, error: data.error?.message || `HTTP ${res.status}` };
    }
    return { ok: true, eventId: data.id };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Google Calendar insert error",
    };
  }
}

export async function updateGoogleCalendarEvent(
  eventId: string,
  startIso: string,
  endIso: string
): Promise<boolean> {
  if (!isGoogleCalendarConfigured() || !eventId) return false;
  const calendarId = process.env.GOOGLE_CALENDAR_ID!;
  try {
    const accessToken = await getGoogleAccessToken();
    const res = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
        calendarId
      )}/events/${encodeURIComponent(eventId)}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          start: { dateTime: startIso },
          end: { dateTime: endIso },
        }),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function deleteGoogleCalendarEvent(eventId: string): Promise<boolean> {
  if (!isGoogleCalendarConfigured() || !eventId) return false;
  const calendarId = process.env.GOOGLE_CALENDAR_ID!;
  try {
    const accessToken = await getGoogleAccessToken();
    const res = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
        calendarId
      )}/events/${encodeURIComponent(eventId)}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    );
    return res.ok || res.status === 404;
  } catch {
    return false;
  }
}

function formatIcsDate(iso: string): string {
  return new Date(iso)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

export function generateICS(params: {
  uid: string;
  title: string;
  description: string;
  startIso: string;
  endIso: string;
  organizerEmail: string;
  attendeeEmail: string;
  attendeeName: string;
  status?: "CONFIRMED" | "CANCELLED";
}): string {
  const safeDesc = params.description.replace(/\r?\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Rabindra Sah//Executive Scheduling//EN",
    "CALSCALE:GREGORIAN",
    `METHOD:${params.status === "CANCELLED" ? "CANCEL" : "REQUEST"}`,
    "BEGIN:VEVENT",
    `UID:${params.uid}@rabindrasah.com`,
    `DTSTAMP:${formatIcsDate(new Date().toISOString())}`,
    `DTSTART:${formatIcsDate(params.startIso)}`,
    `DTEND:${formatIcsDate(params.endIso)}`,
    `SUMMARY:${params.title}`,
    `DESCRIPTION:${safeDesc}`,
    `ORGANIZER;CN=Rabindra Sah:mailto:${params.organizerEmail}`,
    `ATTENDEE;CN=${params.attendeeName};RSVP=TRUE:mailto:${params.attendeeEmail}`,
    `STATUS:${params.status || "CONFIRMED"}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
