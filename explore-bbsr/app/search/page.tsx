
import type { Metadata } from "next";
import { Suspense } from "react";

import {
  Search,
  MapPin,
  Utensils,
  Coffee,
  Newspaper,
  CalendarDays,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SearchContent from "@/components/search/SearchContent";

const searchCategories = [
  {
    name: "Places",
    description: "Explore temples, heritage sites and attractions.",
    icon: MapPin,
  },
  {
    name: "Food",
    description: "Discover Odia cuisine and local food experiences.",
    icon: Utensils,
  },
  {
    name: "Cafes",
    description: "Find coffee, desserts and cafe experiences.",
    icon: Coffee,
  },
  {
    name: "News",
    description: "Read updates and stories from Bhubaneswar.",
    icon: Newspaper,
  },
  {
    name: "Events",
    description: "Explore events and activities.",
    icon: CalendarDays,
  },
];

function SearchLoading() {
  return (
    <section
      className="section-padding"
      aria-label="Loading search results"
      aria-busy="true"
    >
      <Container>
        <div className="mx-auto max-w-3xl animate-pulse">
          <div className="h-16 rounded-2xl bg-gray-100" />
          <div className="mx-auto mt-4 h-4 max-w-md rounded bg-gray-100" />
          <div className="mt-12 h-40 rounded-2xl bg-gray-50" />
        </div>
      </Container>
    </section>
  );
}

export const metadata: Metadata = {
  title: "Search Bhubaneswar Places, Food, Cafes & More",
  description:
    "Search ExploreBBSR to discover temples, tourist attractions, Odia food, cafes, published news and events across Bhubaneswar.",
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Search Bhubaneswar | ExploreBBSR",
    description:
      "Find places, local food experiences, cafes and city information across Bhubaneswar with ExploreBBSR.",
    type: "website",
  },
};

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-orange-50 py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
              <Search size={16} aria-hidden="true" />
              ExploreBBSR Search
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              What are you looking for?
            </h1>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Discover places, food, cafes, news and events across
              Bhubaneswar.
            </p>
          </div>
        </Container>
      </section>

      <Suspense fallback={<SearchLoading />}>
        <SearchContent />
      </Suspense>

      <section className="pb-20">
        <Container>
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
              Explore by Category
            </h2>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {searchCategories.map((category) => {
                const Icon = category.icon;

                return (
                  <div
                    key={category.name}
                    className="rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-sm"
                  >
                    <div
                      className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600"
                      aria-hidden="true"
                    >
                      <Icon size={23} />
                    </div>

                    <h3 className="mt-4 font-bold text-gray-900">
                      {category.name}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      {category.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
