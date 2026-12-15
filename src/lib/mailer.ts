import nodemailer from "nodemailer";

export interface EmailAttachment {
  filename: string;
  content: string;
  contentType?: string;
}

export interface SendEmailPayload {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  attachments?: EmailAttachment[];
}

export interface MailResult {
  ok: boolean;
  configured: boolean;
  provider?: "smtp" | "resend";
  messageId?: string;
  error?: string;
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
}

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

export function isEmailServiceConfigured(): boolean {
  return isSmtpConfigured() || isResendConfigured();
}

export function getRecipientEmail(): string | null {
  return (
    process.env.CONTACT_RECIPIENT_EMAIL ||
    process.env.SMTP_USER ||
    null
  );
}

export async function sendEmail(payload: SendEmailPayload): Promise<MailResult> {
  const fromAddress =
    process.env.SMTP_FROM ||
    (process.env.SMTP_USER
      ? `"Rabindra Sah Platform" <${process.env.SMTP_USER}>`
      : null);

  // 1. Prefer Nodemailer SMTP when configured
  if (isSmtpConfigured() && fromAddress) {
    try {
      const port = Number(process.env.SMTP_PORT || 587);
      const secure =
        process.env.SMTP_SECURE === "true" || port === 465;

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const info = await transporter.sendMail({
        from: fromAddress,
        to: Array.isArray(payload.to) ? payload.to.join(", ") : payload.to,
        replyTo: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
        attachments: payload.attachments?.map((att) => ({
          filename: att.filename,
          content: att.content,
          contentType: att.contentType || "text/plain",
        })),
      });

      return {
        ok: true,
        configured: true,
        provider: "smtp",
        messageId: info.messageId,
      };
    } catch (err) {
      return {
        ok: false,
        configured: true,
        provider: "smtp",
        error:
          err instanceof Error
            ? err.message
            : "SMTP delivery failed",
      };
    }
  }

  // 2. Resend API fallback if RESEND_API_KEY + SMTP_FROM are configured
  if (isResendConfigured()) {
    try {
      const resendFrom =
        process.env.SMTP_FROM || "Rabindra Sah <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: Array.isArray(payload.to) ? payload.to : [payload.to],
          reply_to: payload.replyTo,
          subject: payload.subject,
          html: payload.html,
          text: payload.text,
          attachments: payload.attachments?.map((att) => ({
            filename: att.filename,
            content: Buffer.from(att.content).toString("base64"),
          })),
        }),
      });

      const data = (await res.json()) as { id?: string; message?: string };
      if (!res.ok) {
        return {
          ok: false,
          configured: true,
          provider: "resend",
          error: data.message || `Resend HTTP ${res.status}`,
        };
      }

      return {
        ok: true,
        configured: true,
        provider: "resend",
        messageId: data.id,
      };
    } catch (err) {
      return {
        ok: false,
        configured: true,
        provider: "resend",
        error:
          err instanceof Error
            ? err.message
            : "Resend API request failed",
      };
    }
  }

  return {
    ok: false,
    configured: false,
    error:
      "Email delivery credentials are not configured on the server (SMTP_HOST/SMTP_USER/SMTP_PASS or RESEND_API_KEY).",
  };
}
