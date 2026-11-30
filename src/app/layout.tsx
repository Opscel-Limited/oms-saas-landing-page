import type { Metadata } from "next";
import CookieConsent from '@/components/CookieConsent';
import { Analytics } from '@vercel/analytics/next';
import { Source_Sans_3, Manrope } from "next/font/google";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaTracker from "@/components/CtaTracker";
import StickyCta from "@/components/StickyCta";
import { siteDetails } from '@/data/siteDetails';
import { generateOrganizationSchema } from '@/lib/schema';

import "./globals.css";

// next/font serves each face under a generated family name, so CSS must reach it
// through these variables — a literal "Manrope" matches nothing and silently
// falls back to the system font (which is what shipped until 2026-09-23).
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });
const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-source-sans' });

export const metadata: Metadata = {
  metadataBase: new URL(siteDetails.siteUrl),
  title: siteDetails.metadata.title,
  description: siteDetails.metadata.description,
  alternates: {
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/images/opscel-favicon.webp',
  },
  openGraph: {
    title: siteDetails.metadata.title,
    description: siteDetails.metadata.description,
    url: siteDetails.siteUrl,
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: siteDetails.siteName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteDetails.metadata.title,
    description: siteDetails.metadata.description,
    images: ['/images/twitter-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body
        className={`${manrope.variable} ${sourceSans.variable} ${sourceSans.className} antialiased overflow-x-hidden`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOrganizationSchema()) }}
        />
        <Header />
        <main>
          {children}
        </main>
        <Footer />
        <StickyCta />
        <CtaTracker />
        <CookieConsent gaId={siteDetails.googleAnalyticsId || undefined} />
        {/* Cookieless page counts (no consent needed): the only reliable count of
            search and AI-referred visits, since Google Analytics loads only after
            a visitor accepts cookies. */}
        <Analytics />
      </body>
    </html>
  );
}
