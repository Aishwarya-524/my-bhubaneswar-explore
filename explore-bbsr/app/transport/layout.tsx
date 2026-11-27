import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Public Transport & Travel Guide",
  description:
    "Explore transportation options in Bhubaneswar, including public buses, railway connectivity, airport information, auto-rickshaws and taxi services.",
  openGraph: {
    title: "Bhubaneswar Transport & Travel Guide | ExploreBBSR",
    description:
      "Find general information about buses, trains, airport connectivity and local transport options in Bhubaneswar.",
    type: "website",
  },
};

export default function TransportLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}