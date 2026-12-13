import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import {
  getPersonJsonLd,
  getUi,
  isLanguage,
  type Language,
  PROFILE,
  SITE_URL,
} from "@/content";
import "../globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ko" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLanguage(raw)) return {};
  const locale = raw;
  const isKo = locale === "ko";

  const title = isKo
    ? `${PROFILE.nameKo} — ${PROFILE.titleKo}`
    : `${PROFILE.nameEn} — ${PROFILE.titleEn}`;
  const description = isKo
    ? "현장의 운영 문제를 실제 배포 가능한 소프트웨어와 AI 시스템으로 해결하는 풀스택 개발자 조준형의 포트폴리오입니다."
    : "Full-stack Engineer specializing in Applied AI and end-to-end product execution across commercial LMS (Mua Class), AI assessment, computer vision, and operations.";

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: {
        en: `${SITE_URL}/en`,
        ko: `${SITE_URL}/ko`,
        "x-default": `${SITE_URL}/en`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}`,
      siteName: PROFILE.nameEn,
      locale: isKo ? "ko_KR" : "en_US",
      alternateLocale: isKo ? ["en_US"] : ["ko_KR"],
      images: [
        {
          url: "/justindev_og.png",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/justindev_og.png"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLanguage(raw)) notFound();
  const locale = raw as Language;
  const t = getUi(locale);

  return (
    <html lang={locale}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD from trusted local content
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getPersonJsonLd(locale)),
          }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} antialiased`}
        suppressHydrationWarning
      >
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-black"
        >
          {t.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
