import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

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

export const metadata: Metadata = {
  title: "Rabindra Sah | Engineering & Technology Leader",
  description:
    "Engineering Ideas. Enabling Innovation. Shaping the Future. Rabindra Sah is an engineering and technology professional with over three decades of experience across automotive engineering, product development, manufacturing and digital transformation.",
  keywords: [
    "Rabindra Sah",
    "Chief Engineer",
    "Tata Technologies",
    "Tata Motors",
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
  authors: [{ name: "Rabindra Sah", url: "https://rabindrasah.com" }],
  openGraph: {
    title: "Rabindra Sah | Engineering & Technology Leader",
    description:
      "Engineering Ideas. Enabling Innovation. Shaping the Future. Over 30 years driving automotive engineering, digital manufacturing, and autonomous vehicle simulation.",
    url: "https://rabindrasah.com",
    siteName: "Rabindra Sah",
    images: [
      {
        url: "https://rabindrasah.com/wp-content/uploads/2026/03/Rabindra-Sah-400x400-1.webp",
        width: 400,
        height: 400,
        alt: "Rabindra Sah",
      },
    ],
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rabindra Sah | Engineering & Technology Leader",
    description:
      "Engineering Ideas. Enabling Innovation. Shaping the Future.",
    images: [
      "https://rabindrasah.com/wp-content/uploads/2026/03/Rabindra-Sah-400x400-1.webp",
    ],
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
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="bg-midnight text-brandwhite selection:bg-techteal selection:text-midnight min-h-screen flex flex-col font-sans">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
