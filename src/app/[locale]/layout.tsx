import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = t("title");
  const description = t("description");
  const rawBase = process.env.NEXT_PUBLIC_SITE_URL ?? "https://frenshot.com";
  const base = rawBase.replace(/\/$/, "");

  const pathname = getPathname({ locale: locale as "en" | "ru", href: "/" });
  const openGraphUrl = `${base}${pathname}`;

  const enPath = getPathname({ locale: "en", href: "/" });
  const ruPath = getPathname({ locale: "ru", href: "/" });
  const defaultPath = getPathname({
    locale: routing.defaultLocale,
    href: "/",
  });

  return {
    title,
    description,
    alternates: {
      canonical: openGraphUrl,
      languages: {
        en: `${base}${enPath}`,
        ru: `${base}${ruPath}`,
        "x-default": `${base}${defaultPath}`,
      },
    },
    openGraph: {
      title,
      description,
      locale: locale === "ru" ? "ru_RU" : "en_US",
      siteName: "Frenshot",
      type: "website",
      url: openGraphUrl,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
