import { NextRequest, NextResponse } from "next/server";
import {
  CMS_COOKIE_NAME,
  createSessionToken,
  isCmsConfigured,
  isRequestAuthenticated,
  verifyAdminPassword,
} from "@/lib/auth";
import { getStorageMode, isSupabaseConfigured } from "@/lib/storage";
import { isEmailServiceConfigured, getRecipientEmail } from "@/lib/mailer";
import { isGoogleCalendarConfigured } from "@/lib/googleCalendar";

export async function GET() {
  return NextResponse.json({
    ok: true,
    configured: isCmsConfigured(),
    authenticated: isRequestAuthenticated(),
    storageMode: getStorageMode(),
    supabaseConfigured: isSupabaseConfigured(),
    emailConfigured: isEmailServiceConfigured() && Boolean(getRecipientEmail()),
    calendarConfigured: isGoogleCalendarConfigured(),
  });
}

export async function POST(req: NextRequest) {
  try {
    if (!isCmsConfigured()) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          error:
            "CMS_ADMIN_PASSWORD is not configured in server environment variables.",
        },
        { status: 503 }
      );
    }

    const body = (await req.json()) as { password?: string };
    if (!verifyAdminPassword(body.password || "")) {
      return NextResponse.json(
        { ok: false, error: "Invalid administrator password." },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const forwardedProto = req.headers.get("x-forwarded-proto") || "";
    const isHttps = req.nextUrl.protocol === "https:" || forwardedProto.includes("https");
    const res = NextResponse.json({ ok: true, authenticated: true });
    res.cookies.set(CMS_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return res;
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Authentication failed" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true, authenticated: false });
  res.cookies.delete(CMS_COOKIE_NAME);
  return res;
}
