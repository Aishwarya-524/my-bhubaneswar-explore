
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
} from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import { getEventBySlug, getEvents } from "@/lib/eventApi";
import type { CityEvent } from "@/lib/eventApi";
import EventCard from "@/components/events/EventsCard";

interface EventDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const categoryLabels: Record<string, string> = {
  cultural: "Cultural",
  music: "Music",
  food: "Food",
  community: "Community",
  exhibition: "Exhibition",
};

function formatEventDate(date: string | null) {
  if (!date) {
    return "Date to be announced";
  }

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

async function fetchEvent(slug: string): Promise<CityEvent | null> {
  try {
    const response = await getEventBySlug(slug);

    if (response.data.status !== "published") {
      return null;
    }

    return response.data;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: EventDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await fetchEvent(slug);

  if (!event) {
    return {
      title: "Event Not Found",
      description:
        "The requested event could not be found on ExploreBBSR.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const category = categoryLabels[event.category] || "Event";

  const title = `${event.title} – ${category} Events in Bhubaneswar`;

  const description =
    event.description ||
    `Explore details about ${event.title}, a ${category.toLowerCase()} event in Bhubaneswar, on ExploreBBSR.`;

  return {
    title,
    description,
    openGraph: {
      title: `${event.title} | ExploreBBSR`,
      description,
      type: "article",
      images: event.image ? [event.image] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${event.title} | ExploreBBSR`,
      description,
      images: event.image ? [event.image] : [],
    },
  };
}

async function EventDetailsContent({
  params,
}: EventDetailsPageProps) {
  const { slug } = await params;
  const event = await fetchEvent(slug);

  if (!event) {
    notFound();
  }

  let relatedEvents: CityEvent[] = [];

  try {
    const response = await getEvents();

    relatedEvents = response.data
      .filter(
        (item) =>
          item.status === "published" &&
          item.category === event.category &&
          item.slug !== event.slug
      )
      .slice(0, 3);
  } catch (error) {
    console.error("Failed to load related events:", error);
  }

  return (
    <main>
      {/* Event Hero */}
      <section className="bg-secondary py-10 sm:py-14">
        <Container size="xl">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to Events
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
            <div className="relative h-72 overflow-hidden rounded-2xl bg-orange-50 sm:h-96">
              {event.image ? (
                <Image
                  src={event.image}
                  alt={`Illustrative image for ${event.title}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <CalendarDays
                    size={80}
                    className="text-primary/40"
                  />
                </div>
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="primary">
                  {categoryLabels[event.category]}
                </Badge>

                {event.featured && (
                  <Badge variant="warning">
                    Featured
                  </Badge>
                )}
              </div>

              <h1 className="mt-5 text-3xl font-extrabold text-heading sm:text-4xl lg:text-5xl">
                {event.title}
              </h1>

              <p className="mt-5 text-base leading-8 text-body">
                {event.description}
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-center gap-3 text-sm text-body">
                  <CalendarDays
                    size={19}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    {formatEventDate(event.startDate)}
                    {event.endDate &&
                      event.endDate !== event.startDate &&
                      ` – ${formatEventDate(event.endDate)}`}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm text-body">
                  <Clock
                    size={19}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    {event.startTime || "Time to be announced"}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm text-body">
                  <MapPin
                    size={19}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{event.venue}</span>
                </div>

                <div className="flex items-center gap-3 text-sm text-body">
                  <Ticket
                    size={19}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{event.price}</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Event Information */}
      <section className="section-padding bg-white">
        <Container size="xl">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-heading sm:text-3xl">
              About This Event
            </h2>

            <p className="mt-5 leading-8 text-body">
              {event.description}
            </p>

            <div className="mt-8 rounded-2xl border border-border bg-secondary p-6">
              <h3 className="text-lg font-bold text-heading">
                Event Information
              </h3>

              <div className="mt-5 space-y-4 text-sm text-body">
                <p>
                  <strong>Date:</strong>{" "}
                  {formatEventDate(event.startDate)}
                </p>

                <p>
                  <strong>Time:</strong>{" "}
                  {event.startTime || "To be announced"}
                </p>

                <p>
                  <strong>Venue:</strong> {event.venue}
                </p>

                <p>
                  <strong>Price:</strong> {event.price}
                </p>
              </div>
            </div>

            <Link
              href="/events"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <ArrowLeft size={17} aria-hidden="true" />
              Explore All Events
            </Link>
          </div>
        </Container>
      </section>

      {/* Related Events */}
      {relatedEvents.length > 0 && (
        <section className="section-padding border-t border-border bg-secondary">
          <Container size="xl">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-heading sm:text-3xl">
                  Related Events
                </h2>

                <p className="mt-3 text-body">
                  Discover more events in the same category.
                </p>
              </div>

              <Link
                href="/events"
                className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Explore All
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {relatedEvents.map((item) => (
                <EventCard key={item._id} event={item} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}

function EventDetailsLoading() {
  return (
    <section className="section-padding">
      <Container size="xl">
        <p className="text-center text-muted">
          Loading event details...
        </p>
      </Container>
    </section>
  );
}

export default function EventDetailsPage({
  params,
}: EventDetailsPageProps) {
  return (
    <Suspense fallback={<EventDetailsLoading />}>
      <EventDetailsContent params={params} />
    </Suspense>
  );
}
