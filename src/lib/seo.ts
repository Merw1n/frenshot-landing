import type { Metadata } from "next";
import { getEnv } from "@/lib/env";

export function siteBaseUrl(): string {
  const raw = getEnv().NEXT_PUBLIC_SITE_URL ?? "https://frenshot.com";
  return raw.replace(/\/$/, "");
}

export function buildPageMetadata(input: {
  title: string;
  description: string;
}): Metadata {
  const base = siteBaseUrl();
  const ogImage = `${base}/og-image.png`;

  return {
    title: {
      default: input.title,
      template: "%s | Frenshot",
    },
    description: input.description,
    metadataBase: new URL(base),
    keywords: [
      "frenshot",
      "photo predictions",
      "social staking",
      "earn FREN",
      "missions",
      "leaderboard",
      "web3 social",
    ],
    authors: [{ name: "Frenshot Team", url: base }],
    creator: "Frenshot",
    publisher: "Frenshot",
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-snippet": -1 },
    },
    alternates: {
      canonical: base,
    },
    openGraph: {
      title: input.title,
      description: input.description,
      locale: "en_US",
      siteName: "Frenshot",
      type: "website",
      url: base,
      images: [{ url: ogImage, width: 1200, height: 630, alt: "Frenshot — predict, stake, earn" }],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      site: "@frenshot",
      creator: "@frenshot",
      images: [ogImage],
    },
  };
}

export type FaqLdItem = { question: string; answer: string };

export function faqJsonLd(items: FaqLdItem[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  });
}
