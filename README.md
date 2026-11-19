# Rabindra Sah — Premium Animated Personal Brand Website
> **Engineering Ideas. Enabling Innovation. Shaping the Future.**

A state-of-the-art, high-performance personal platform for **Rabindra Sah**, Chief Engineer and Technology Leader with over three decades of distinguished leadership across automotive engineering, product development, manufacturing, and digital transformation.

---

## 💎 Design Direction & Brand Strategy

Inspired by the executive digital identities of global technology pioneers (NVIDIA, Andrew Ng, Stanford HAI), this redesign combines executive authority, sophisticated typography, subtle Three.js 3D interaction, and editorial clarity:

- **Midnight Navy & Deep Blue Palette**: Midnight Navy (`#101C33`), Deep Blue (`#142944`), Ocean Blue (`#176B87`), Technology Teal (`#20B7B0`), Innovation Violet (`#8065D8`), Achievement Gold (`#E3A64B`), Brand White (`#F5F7FA`), Light Editorial Background (`#F3F6F9`).
- **Interactive 3D Engineering Hero**: Lightweight, hardware-accelerated Three.js canvas featuring a rotating digital globe, connected technology nodes, wireframe structures, pulsing equatorial orbits, and interactive cursor inertia with reduced-motion fallback.
- **Editorial 4-Pillar Philosophy**: Visual storytelling anchored in the central brand philosophy:
  - **COLLABORATE**: Cross-functional team alignment, client partnership, enterprise co-innovation.
  - **SHARE**: Knowledge transfer, technical mentorship, product lifecycle lessons.
  - **LEARN**: Continuous technical curiosity (BITS Pilani M.Tech, DGCA Remote Pilot Licence).
  - **EXPERIENCE**: Grounding strategy in 30+ years of physical and digital execution.
- **Interactive Professional Timeline**: Expandable milestone cards with animated SVG connecting lines, technology tags, and explicit audit status badges.
- **Factual Integrity & Content Audit**: An interactive verification modal that monitors all biographical, career, and research claims against source archive records.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5.6
- **Styling**: Tailwind CSS 3.4 with custom executive palette & typography extensions
- **3D Interaction**: Three.js (Optimized WebGL Canvas with device pixel ratio clamping)
- **Icons**: Lucide React
- **Animations**: Framer Motion & CSS Keyframes (marquee, glow, float, shimmer)
- **Direct Engagement**: Verified WhatsApp API (`NEXT_PUBLIC_WHATSAPP_NUMBER`) & validated enquiry forms

---

## 📁 Project Structure

```
rabindra-sah-brand/
├── .env.local                     # Verified WhatsApp number & environment config
├── package.json                   # Dependencies & scripts
├── tailwind.config.ts             # Custom palette: midnight, ocean, techteal, violet, gold
├── tsconfig.json                  # TypeScript compiler settings
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout with SEO OpenGraph metadata & fonts
│   │   ├── page.tsx               # Master homepage bringing together all 11 sections
│   │   ├── not-found.tsx          # Custom executive 404 page
│   │   ├── about/page.tsx         # Dedicated About & Brand Pillars route
│   │   ├── experience/page.tsx    # Dedicated Career Timeline route
│   │   ├── education/page.tsx     # Dedicated BITS Pilani & NIT Patna route
│   │   ├── projects/page.tsx      # Dedicated Unreal AV Simulation route
│   │   ├── expertise/page.tsx     # Dedicated Domain & Technology Grid route
│   │   ├── certifications/page.tsx# Dedicated DGCA Remote Pilot route
│   │   ├── achievements/page.tsx  # Dedicated Milestones & Capabilities route
│   │   ├── insights/page.tsx      # Dedicated LinkedIn Insights route
│   │   └── contact/page.tsx       # Dedicated Executive Enquiry & Meeting route
│   ├── components/
│   │   ├── Navbar.tsx             # Sticky navigation with audit pill & mobile drawer
│   │   ├── Hero3DCanvas.tsx       # Three.js 3D digital globe & technology nodes
│   │   ├── Hero.tsx               # Cinematic hero, real portrait, CTAs, ticker
│   │   ├── BrandPillars.tsx       # Collaborate, Share, Learn, Experience
│   │   ├── Timeline.tsx           # Vertical career timeline with expandable cards
│   │   ├── EducationCard.tsx      # Academic credentials & collegiate topper honors
│   │   ├── ProjectShowcase.tsx    # Unreal Engine autonomous vehicle simulation
│   │   ├── TechnologyGrid.tsx     # Verified domains & contextual ARC overview
│   │   ├── CertificationCard.tsx  # DGCA Remote Pilot Licence with privacy ID toggle
│   │   ├── AchievementsSection.tsx# Verified milestones, Industry 4.0 program
│   │   ├── LinkedInFeed.tsx       # LinkedIn professional insights & connect CTA
│   │   ├── ContactSection.tsx     # Validated enquiry form & meeting scheduler
│   │   ├── FloatingWhatsApp.tsx   # Verified WhatsApp button with prefilled message
│   │   ├── Footer.tsx             # Executive footer, newsletter & social links
│   │   └── VerificationNoticeModal.tsx # Transparency & client sign-off drawer
│   ├── data/
│   │   └── profileData.ts         # Complete factual dataset with audit flags
│   └── lib/
│       └── utils.ts               # Classname merge utilities
```

---

## 🔒 Content Verification & Audit Protocol

In accordance with strict client briefing rules, this platform enforces a 100% factual policy:
1. **No Hallucinated Data**: No missing employment dates or invented credentials.
2. **Flagged for Sign-Off**:
   - `Chief Engineer – Strategic Projects at Tata Technologies`: Flagged to confirm current designation and active dates.
   - `Tata Motors Senior Engineer`: Flagged for exact calendar years.
   - `Unreal Engine AV Simulation Project`: Flagged for current status and personal contribution breakdown.
   - `Patents & Publications`: Section structure created; specific patent numbers and citations held until client sign-off.
   - `DGCA Credential ID`: Public display protected by consent toggle (`IG22BLD0105101 PC05220000027`).
   - `Unsupported Counters`: Legacy homepage counters (`120+`, `18`, `85%`, `200+`, `100%`) excluded to protect credibility.

---

## 🚀 Getting Started

### 1. Set Active Workspace
In your editor / IDE, open or set the workspace folder to:
```
C:\Users\Dell\.gemini\antigravity\scratch\rabindra-sah-brand
```

### 2. Development Server
Run the local dev server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the live website.

### 3. Production Build
```bash
npm run build
npm run start
```
