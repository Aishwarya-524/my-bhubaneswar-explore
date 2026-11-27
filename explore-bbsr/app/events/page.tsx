import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Sparkles,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import SectionHeading from "@/components/ui/SectionHeading";

import EventCard from "@/components/events/EventsCard";
import EventsGrid from "@/components/events/EventsGrid";

import {
  getFeaturedEvents,
  getPublishedEvents,
  type CityEvent,
} from "@/lib/eventApi";

export const metadata: Metadata = {
  title: "Events in Bhubaneswar",
  description:
    "Discover cultural celebrations, music performances, food experiences, exhibitions and community activities in Bhubaneswar.",
  openGraph: {
    title: "Events in Bhubaneswar | ExploreBBSR",
    description:
      "Explore cultural events, exhibitions, music performances and community activities around Bhubaneswar.",
    type: "website",
  },
};

async function EventsContent()  { 
   await connection();

  let featuredEvents: CityEvent[] = [];
  let hasPublishedEvents = false;

  try {
    const [featuredResponse, publishedResponse] =
      await Promise.all([
        getFeaturedEvents(),
        getPublishedEvents(),
      ]);

    featuredEvents = featuredResponse.data;
    hasPublishedEvents = publishedResponse.data.length > 0;
  } catch (error) {
    console.error("Failed to load events:", error);
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-orange-50 py-16 sm:py-20">
        <Container size="xl">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="primary">
              ExploreBBSR Events
            </Badge>

            <div className="mx-auto mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-primary">
              <CalendarDays size={32} aria-hidden="true" />
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-heading sm:text-5xl lg:text-6xl">
              Discover Events in{" "}
              <span className="text-primary">
                Bhubaneswar
              </span>
            </h1>

            <p className="mt-6 text-base leading-8 text-body sm:text-lg">
              Explore cultural celebrations, music performances,
              food experiences, exhibitions and community activities
              around the city.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="#all-events"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
              >
                Explore Events
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <Link
                href="/places"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
              >
                Explore Places
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Events */}
      {featuredEvents.length > 0 && (
        <section className="section-padding bg-white">
          <Container size="xl">
            <SectionHeading
              title="Featured Events"
              subtitle="Discover selected experiences and activities around the city."
            />

            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {featuredEvents.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* All Events */}
      <section
        id="all-events"
        className="section-padding bg-secondary"
      >
        <Container size="xl">
          <SectionHeading
            title="Explore All Events"
            subtitle="Find events by searching or selecting a category."
          />

          {hasPublishedEvents ? (
            <div className="mt-10">
              <EventsGrid />
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-border bg-white px-6 py-16 text-center">
              <Sparkles
                size={32}
                className="mx-auto text-primary"
              />

              <h3 className="mt-5 text-xl font-bold text-heading">
                Upcoming Events Coming Soon
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-body">
                We're preparing verified event information for
                Bhubaneswar. Please check back for published
                dates, venues and event details.
              </p>

              <Link
                href="/news"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
              >
                Explore City News
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

export default function EventsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-muted">
          Loading events...
        </div>
      }
    >
      <EventsContent />
    </Suspense>
  );
}

