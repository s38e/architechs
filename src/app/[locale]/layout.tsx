import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "../../i18n/routing";
import React from "react";
import { getLangDir } from "rtl-detect";
import "./globals.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ArchITechs - Tech Solutions",
  description:
    "Founded in 2014 in Canada, archITechs delivers high-impact IT services and SaaS solutions. We specialize in custom applications, automation, and government/enterprise technologies.",

  // openGraph: {
  //   url: "https://www.logojulio.com",
  //   siteName: "ArchITechs - Tech Solutions",
  //   title: "ArchITechs - Tech Solutions",
  //   description:
  //     "Founded in 2014 in Canada, archITechs delivers high-impact IT services and SaaS solutions. We specialize in custom applications, automation, and government/enterprise technologies.",
  //   images: {
  //     url: "/assets/OG.jpg",
  //     width: 1200,
  //     height: 630,
  //     alt: "Founded in 2014 in Canada, archITechs delivers high-impact IT services and SaaS solutions. We specialize in custom applications, automation, and government/enterprise technologies.",
  //   },
  //   type: "website",
  // },

  // twitter: {
  //   card: "summary_large_image",
  //   title: "ArchITechs - Tech Solutions",
  //   description:
  //     "Founded in 2014 in Canada, archITechs delivers high-impact IT services and SaaS solutions. We specialize in custom applications, automation, and government/enterprise technologies.",

  //   images: ["/assets/OG.jpg"],
  // },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;
  const direction = getLangDir(locale);
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale} dir={direction}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
