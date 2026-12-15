# Rabindra Sah — Executive Personal Brand Platform
> **Engineering Ideas. Enabling Innovation. Shaping the Future.**

Full-stack responsive executive platform for **Rabindra Sah**, Chief Technology Officer at the **Indian Register of Shipping**, with over three decades of leadership across maritime digitalization, automotive engineering, product development, manufacturing, and enterprise transformation.

---

## Key Capabilities & Sections

- **Full-Width Responsive Executive Design**: Utilizes 95% desktop viewport width (`max-w-[1800px]`), preserving the Midnight Navy, Deep Blue, Ocean Blue, Technology Teal, Innovation Violet, and Achievement Gold visual identity, Three.js interactive hero globe, and smooth keyframe/Framer Motion animations.
- **Grouped Header Dropdowns**: Compact top bar organizing **Home**, **About**, **Career** (Experience, Education, Roles & Affiliations), **Expertise** (Projects, Technology Competencies, Certifications), **Engagements** (Events & Speaking, Achievements, Games & Sports), **Insights** (Blogs, Articles & Publications, News, LinkedIn Insights), **Gallery** (Video Showcase, Unified Media Gallery), and **Let's Connect**.
- **Updated Career & Roles**:
  - **Chief Technology Officer** — Indian Register of Shipping (`03/2024 – Present`, Mumbai, On-site)
  - **Advisory Board & Management Team** — Centre of Excellence in Maritime and Shipbuilding (CEMS) (`12/2022 – Present`, India, Hybrid)
  - **Chief Engineer – Strategic Projects** — Tata Technologies (27-year cumulative career, `04/1997 – 03/2024`)
  - **Senior Engineer – Design and Development** — Tata Motors
- **Ordered YouTube Video Showcase (`/videos` & Homepage)**: Paste any YouTube URL (`watch`, `youtu.be`, `shorts`, `live`, or `embed`) in `/admin`; videos appear as ordered small thumbnail cards and expand into an inline `youtube-nocookie.com` modal player directly on the site without redirecting away to YouTube.
- **Media Lightbox & Unified Gallery**: Multi-photograph and optional video support across sections, automatically aggregated and deduplicated into a filterable Unified Media Gallery (by section, media type, and year).
- **MM/YYYY Formatting & Latest-First Sorting**: Consistent `MM/YYYY` formatting and chronological descending sorting across Experience, Roles, Events, Sports, Insights, Projects, Videos, and Achievements.
- **Full-CRUD Admin Panel (`/admin`)**: Authenticated dashboard backed by Supabase PostgreSQL + Storage (or filesystem fallback) to create, edit, reorder, upload media, publish/unpublish, and delete entries across Videos, Blogs/Insights, Events, Sports, Roles, Experience, Education, Projects, Certifications, Achievements, Brand Copy, Booked Appointments, and Calendar availability.
- **Real Email Contact Delivery (`/api/contact`)**: Server-side validated enquiry form with honeypot, timing check, IP rate limiting, and Nodemailer SMTP or Resend email delivery.
- **Appointment Slot Booking (`/api/bookings`)**: Time-zone aware slot availability, past-date and double-booking prevention, optional Google Calendar bi-directional sync, `.ics` calendar invites, confirmation emails, rescheduling, and cancellation.

---

## Environment Configuration (`.env.local` or Hosting Dashboard)

Copy `.env.example` to `.env.local` and configure required server-side secrets:

```env
NEXT_PUBLIC_SITE_URL=https://rabindrasah.com
NEXT_PUBLIC_WHATSAPP_NUMBER=917488173678

# Real Email Delivery (Required for Contact Form & Booking Confirmations)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-char-app-password
SMTP_FROM="Rabindra Sah Website <your-email@gmail.com>"
CONTACT_RECIPIENT_EMAIL=rabindra-email@domain.com

# Optional Alternative: Resend API
# RESEND_API_KEY=re_xxxxxxxxx

# Optional Google Calendar API Sync (Service Account)
# GOOGLE_CALENDAR_ID=primary
# GOOGLE_SERVICE_ACCOUNT_EMAIL=service-account@project.iam.gserviceaccount.com
# GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# CMS Admin Security (Required for /admin login)
CMS_ADMIN_PASSWORD=choose-a-strong-password
CMS_AUTH_SECRET=random-64-char-secret

# Supabase Database & Media Storage (Primary Persistent Production Store)
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
SUPABASE_STORAGE_BUCKET=media

# Optional Alternative Serverless KV (Fallback if Supabase is not configured)
# KV_REST_API_URL=https://...
# KV_REST_API_TOKEN=...
```

---

## Supabase Database & Storage Setup

1. Create a Supabase project (or open your existing one).
2. Open the **SQL Editor** in Supabase and run the entire contents of [`supabase/schema.sql`](./supabase/schema.sql).
   - This creates the `public.site_store` table (with RLS enabled for `service_role`) and creates a public `media` storage bucket for uploaded photos/videos.
3. In **Project Settings -> API**, copy:
   - **Project URL** -> `SUPABASE_URL`
   - **service_role secret key** -> `SUPABASE_SERVICE_ROLE_KEY` (keep strictly server-side; never expose as `NEXT_PUBLIC_*`)
4. Add those variables along with `CMS_ADMIN_PASSWORD` and `CMS_AUTH_SECRET` to `.env.local` (for local runs) or your hosting provider's Environment Variables (Vercel / Render / Railway).

---

## Local Verification & Production Hosting

```bash
npm install
npm run build
npm run start
```

### Recommended Hosting Platforms (Full-Stack Next.js 14)
Because this platform includes server-side API routes (`/api/contact`, `/api/bookings`, `/api/cms`, `/api/media/upload`) for secure email credentials, booking conflict checks, and Supabase CMS persistence, deploy to a **Next.js-capable host**:
- **Vercel** (`vercel deploy --prod`) with `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `CMS_ADMIN_PASSWORD` configured for full database and uploaded media persistence across serverless invocations.
- **Render / Railway / Docker / VPS** running `npm run build && npm run start` (uses Supabase when configured, or falls back to local JSON persistence in `./data/` and uploads in `./public/uploads/`).
