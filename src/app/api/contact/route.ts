import { NextRequest, NextResponse } from "next/server";
import {
  sendEmail,
  isEmailServiceConfigured,
  getRecipientEmail,
} from "@/lib/mailer";

// In-memory IP rate limit map (5 requests per 15 minutes per IP)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= 5) return false;
  entry.count += 1;
  return true;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function GET() {
  return NextResponse.json({
    emailConfigured: isEmailServiceConfigured() && Boolean(getRecipientEmail()),
  });
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiries submitted recently. Please wait a few minutes before trying again.",
        },
        { status: 429 }
      );
    }

    const body = (await req.json()) as {
      name?: string;
      email?: string;
      organization?: string;
      enquiryType?: string;
      message?: string;
      website?: string; // honeypot
      loadedAt?: number;
    };

    // Spam protection: honeypot check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Spam check rejected." },
        { status: 400 }
      );
    }

    // Spam protection: minimum human fill time (1.5s)
    if (body.loadedAt && Date.now() - body.loadedAt < 1500) {
      return NextResponse.json(
        { ok: false, error: "Submission was too rapid. Please try again." },
        { status: 400 }
      );
    }

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const organization = (body.organization || "").trim();
    const enquiryType = (body.enquiryType || "Professional networking").trim();
    const message = (body.message || "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Full name is required." },
        { status: 400 }
      );
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "A valid email address is required." },
        { status: 400 }
      );
    }
    if (!message || message.length < 15) {
      return NextResponse.json(
        { ok: false, error: "Message must be at least 15 characters long." },
        { status: 400 }
      );
    }

    const recipient = getRecipientEmail();
    if (!isEmailServiceConfigured() || !recipient) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          error:
            "Email delivery service is not yet configured on the server. Please configure SMTP credentials or RESEND_API_KEY and CONTACT_RECIPIENT_EMAIL in environment variables, or reach out directly via WhatsApp.",
        },
        { status: 503 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeOrg = escapeHtml(organization || "Not specified");
    const safeType = escapeHtml(enquiryType);
    const safeMsg = escapeHtml(message).replace(/\n/g, "<br/>");

    const result = await sendEmail({
      to: recipient,
      replyTo: email.replace(/[\r\n]/g, ""),
      subject: `[Rabindra Sah Website] ${enquiryType.replace(/[\r\n]/g, " ")} — ${name.replace(/[\r\n]/g, " ")}`,
      text: [
        `New Executive Website Enquiry`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Organization: ${organization || "Not specified"}`,
        `Enquiry Type: ${enquiryType}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; background: #101C33; color: #F5F7FA; padding: 28px; border-radius: 12px; border: 1px solid #1C375C;">
          <h2 style="color: #20B7B0; margin: 0 0 12px;">New Website Enquiry</h2>
          <p style="color: #AEBBCB; font-size: 13px; margin-bottom: 20px;">Submitted via rabindrasah.com contact form</p>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #AEBBCB; width: 140px;">Name:</td><td style="color: #fff; font-weight: bold;">${safeName}</td></tr>
            <tr><td style="padding: 8px 0; color: #AEBBCB;">Email:</td><td style="color: #20B7B0;">${safeEmail}</td></tr>
            <tr><td style="padding: 8px 0; color: #AEBBCB;">Organization:</td><td style="color: #fff;">${safeOrg}</td></tr>
            <tr><td style="padding: 8px 0; color: #AEBBCB;">Category:</td><td style="color: #E3A64B;">${safeType}</td></tr>
          </table>
          <div style="margin-top: 20px; padding: 16px; background: #142944; border-radius: 8px; border-left: 3px solid #20B7B0;">
            <div style="color: #AEBBCB; font-size: 12px; text-transform: uppercase; margin-bottom: 8px;">Message</div>
            <div style="color: #F5F7FA; line-height: 1.6;">${safeMsg}</div>
          </div>
        </div>
      `,
    });

    if (!result.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: result.configured,
          error: result.error || "Unable to deliver email right now.",
        },
        { status: result.configured ? 502 : 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      messageId: result.messageId,
      message: "Your enquiry has been delivered to Rabindra Sah.",
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Unexpected server error.",
      },
      { status: 500 }
    );
  }
}
