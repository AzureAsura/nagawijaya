import type { Metadata } from "next";
import { Inter_Tight, Archivo } from "next/font/google";
import { notFound } from "next/navigation";
import SmoothScroll from "@/components/shared/smooth-scroll";
import { BRAND, SITE_URL, ogImages } from "@/constant";
import { LOCALES, getDictionary, hasLocale } from "@/dictionaries";
import "../globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: "600",
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { meta, ogLocale } = getDictionary(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    applicationName: BRAND,
    authors: [{ name: BRAND }],
    creator: BRAND,
    publisher: BRAND,
    category: "car rental",
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
    formatDetection: { telephone: false, email: false, address: false },
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", id: "/id", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      siteName: BRAND,
      title: meta.title,
      description: meta.description,
      url: `/${lang}`,
      locale: ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== lang).map(
        (l) => getDictionary(l).ogLocale,
      ),
      images: ogImages(lang, meta.ogImageAlt),
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ogImages(lang, meta.ogImageAlt),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${interTight.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
