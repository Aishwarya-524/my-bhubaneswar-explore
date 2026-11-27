
import type { Metadata } from "next";
import "./globals.css";

import SiteLayout from "@/components/layout/SiteLayout";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl,

  title: {
    default: "ExploreBBSR | Discover the Soul of Bhubaneswar",
    template: "%s | ExploreBBSR",
  },

  description:
    "Discover Bhubaneswar's temples, heritage sites, local food experiences, cafes, events and city attractions with ExploreBBSR.",

  keywords: [
    "ExploreBBSR",
    "Bhubaneswar",
    "Bhubaneswar Tourism",
    "Places to visit in Bhubaneswar",
    "Temples in Bhubaneswar",
    "Bhubaneswar Heritage",
    "Odia Food",
    "Cafes in Bhubaneswar",
    "Bhubaneswar Travel Guide",
  ],

  applicationName: "ExploreBBSR",

  authors: [{ name: "ExploreBBSR" }],

  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ExploreBBSR",
    title: "ExploreBBSR | Discover the Soul of Bhubaneswar",
    description:
      "Explore temples, heritage sites, local food experiences, cafes and attractions across Bhubaneswar.",
  },

  twitter: {
    card: "summary_large_image",
    title: "ExploreBBSR | Discover the Soul of Bhubaneswar",
    description:
      "Discover the best of Bhubaneswar with ExploreBBSR.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-screen">
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
