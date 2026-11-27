
import type { Metadata } from "next";

import Hero from "@/components/home/Hero";
import CategorySection from "@/components/home/CategorySection";
import FeaturedPlaces from "@/components/home/FeaturedPlaces";
import AboutSection from "@/components/home/AboutSection";
import FeaturedFood from "@/components/home/FeaturedFood";
import FeaturedCafes from "@/components/home/FeaturedCafes";
import EventsSection from "@/components/home/EventsSection";
import MapPreview from "@/components/home/MapPreview";
import NewsSection from "@/components/home/NewsSection";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Explore Bhubaneswar | Temples, Food, Cafes & Attractions",

  description:
    "Explore Bhubaneswar with ExploreBBSR. Discover famous temples, heritage sites, Odia food experiences, cafes, events and attractions across the city.",

  openGraph: {
    title: "Explore Bhubaneswar | ExploreBBSR",
    description:
      "Your guide to discovering Bhubaneswar's temples, heritage, local food, cafes and city attractions.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategorySection />
      <FeaturedPlaces />
      <AboutSection />
      <FeaturedFood />
      <FeaturedCafes />
      <EventsSection />
      <MapPreview />
      <NewsSection />
      <CTASection />
    </>
  );
}
