import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CmsProvider } from "@/context/CmsContext";
import { AUTHENTIC_MEDIA, PROFILE_DATA } from "@/data/profileData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rabindrasah.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Rabindra Sah | Chief Technology Officer — Indian Register of Shipping | Engineering & Technology Leader",
  description:
    "Engineering Ideas. Enabling Innovation. Shaping the Future. Rabindra Sah is Chief Technology Officer at the Indian Register of Shipping with over three decades of executive leadership across maritime digitalization, automotive engineering, product development, manufacturing, and digital transformation.",
  keywords: [
    "Rabindra Sah",
    "Chief Technology Officer",
    "Indian Register of Shipping",
    "CEMS Maritime",
    "Chief Engineer",
    "Tata Technologies",
    "Tata Motors",
    "Maritime Digitalization",
    "Automotive Engineering",
    "Digital Transformation",
    "Autonomous Vehicles",
    "Unreal Engine Simulation",
    "Industry 4.0",
    "Digital Manufacturing",
    "BITS Pilani",
    "NIT Patna",
    "DGCA Remote Pilot Licence",
  ],
  authors: [{ name: "Rabindra Sah", url: siteUrl }],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Rabindra Sah | Chief Technology Officer & Technology Leader",
    description:
      "Engineering Ideas. Enabling Innovation. Shaping the Future. Chief Technology Officer at Indian Register of Shipping driving maritime digitalization, automotive innovation, and Industry 4.0 transformation.",
    url: siteUrl,
    siteName: "Rabindra Sah",
    images: [
      {
        url: AUTHENTIC_MEDIA.portraitPrimary,
        width: 400,
        height: 400,
        alt: "Rabindra Sah — Chief Technology Officer",
      },
    ],
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rabindra Sah | Chief Technology Officer & Technology Leader",
    description:
      "Engineering Ideas. Enabling Innovation. Shaping the Future.",
    images: [AUTHENTIC_MEDIA.portraitPrimary],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE_DATA.brand.fullName,
    jobTitle: "Chief Technology Officer",
    worksFor: {
      "@type": "Organization",
      name: "Indian Register of Shipping",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "BITS Pilani",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "National Institute of Technology, Patna",
      },
    ],
    url: siteUrl,
    image: AUTHENTIC_MEDIA.portraitPrimary,
    sameAs: [
      PROFILE_DATA.socialLinks.linkedin,
      PROFILE_DATA.socialLinks.youtube,
      PROFILE_DATA.socialLinks.xTwitter,
      PROFILE_DATA.socialLinks.instagram,
      PROFILE_DATA.socialLinks.facebook,
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="bg-midnight text-brandwhite selection:bg-techteal selection:text-midnight min-h-screen flex flex-col font-sans overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <CmsProvider>
          {children}
          <FloatingWhatsApp />
        </CmsProvider>
      </body>
    </html>
  );
}
