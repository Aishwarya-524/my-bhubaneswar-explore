
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interactive Map of Bhubaneswar",
  description:
    "Explore Bhubaneswar on an interactive city map. Discover temples, heritage attractions, nature spots and shopping destinations by location.",
  openGraph: {
    title: "Interactive Map of Bhubaneswar | ExploreBBSR",
    description:
      "Find selected temples, heritage sites, green spaces and shopping destinations across Bhubaneswar using the ExploreBBSR interactive map.",
    type: "website",
  },
};

export default function MapLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
