import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { getNavigation, getSiteSettings } from "@/lib/api";
import { SITE_URL } from "@/lib/config";
import LegacyScripts from "@/components/layout/LegacyScripts";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const name = settings?.site_name ?? "NetApp Excellerator";
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: settings?.default_meta_title || name, template: `%s | NetApp Excellerator` },
    description: settings?.default_meta_description || undefined,
    icons: settings?.favicon ? { icon: settings.favicon } : undefined,
    openGraph: {
      siteName: name,
      type: "website",
      images: settings?.default_og_image ? [settings.default_og_image] : undefined,
    },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [settings, navigation] = await Promise.all([getSiteSettings(), getNavigation()]);
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings?.site_name ?? "NetApp Excellerator",
    url: SITE_URL,
    logo: settings?.logo ?? undefined,
    email: settings?.contact_email,
    sameAs: settings?.social_links.map((link) => link.url),
  };
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/vendor/bootstrap/bootstrap.min.css" />
        <link rel="stylesheet" href="/vendor/fontawesome/css/all.min.css" />
        <link rel="stylesheet" href="/vendor/swiper/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/vendor/aos/aos.css" />
        <link rel="stylesheet" href="/assets/css/jquery.fancybox.min.css" />
        <link rel="stylesheet" href="/assets/css/owl.carousel.min.css" />
        <link rel="stylesheet" href="/assets/css/owl.theme.default.min.css" />
        <link rel="stylesheet" href="/assets/css/circle.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
        <link rel="stylesheet" href="/assets/css/echocard.css" />
        <link rel="stylesheet" href="/assets/css/responsive.css" />
      </head>
      <body>
        <div className="main smooth-scroll">
          <Header items={navigation.header ?? []} topbar={navigation.topbar ?? []} logo={settings?.logo ?? null} />
          <main id="main">{children}</main>
          <Footer items={navigation.footer ?? []} settings={settings} />
        </div>
        <LegacyScripts />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
