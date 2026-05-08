import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { buildPageMetadata, siteBaseUrl } from "@/lib/seo";
import { getEnv } from "@/lib/env";
import { MixpanelInit } from "@/components/MixpanelInit";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata");
  return buildPageMetadata({
    title: t("title"),
    description: t("description"),
  });
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const messages = await getMessages();
  const base = siteBaseUrl();
  const mixpanelToken = getEnv().NEXT_PUBLIC_MIXPANEL_TOKEN ?? "";

  const organizationJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Frenshot",
    url: base,
    logo: `${base}/Logo.png`,
    sameAs: [
      "https://x.com/frenshot",
      "https://t.me/frenshot",
      "https://discord.gg/frenshot",
    ],
    description:
      "Social prediction platform — rate photos, predict winners, and earn FREN while building your on-chain identity.",
  });

  const websiteJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Frenshot",
    url: base,
  });

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: organizationJsonLd }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: websiteJsonLd }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <MixpanelInit token={mixpanelToken} />
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
