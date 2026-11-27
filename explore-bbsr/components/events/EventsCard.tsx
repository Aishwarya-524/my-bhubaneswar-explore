
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Ticket,
} from "lucide-react";

import type { CityEvent } from "@/lib/eventApi";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface EventCardProps {
  event: CityEvent;
}

const categoryLabels: Record<string, string> = {
  cultural: "Cultural",
  music: "Music",
  food: "Food",
  community: "Community",
  exhibition: "Exhibition",
};

export default function EventCard({ event }: EventCardProps) {
  const formattedDate = event.startDate
    ? new Date(event.startDate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Date to be announced";

  const focusStyles = `
    rounded-sm
    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-primary
    focus-visible:ring-offset-2
  `;

  return (
    <Card padding="none" hover className="group overflow-hidden">
      {/* Event Image */}
      <Link
        href={`/events/${event.slug}`}
        aria-label={`View details about ${event.title}`}
        className={`
          relative block h-56 overflow-hidden
          ${focusStyles}
        `}
      >
        {event.image ? (
          <Image
            src={event.image}
            alt={`Illustrative image for ${event.title}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-orange-50">
            <CalendarDays
              size={64}
              className="text-primary/40"
              aria-hidden="true"
            />
          </div>
        )}

        <div className="absolute left-4 top-4">
          <Badge variant="primary">
            {categoryLabels[event.category]}
          </Badge>
        </div>

        {event.featured && (
          <div className="absolute right-4 top-4">
            <Badge variant="warning">Featured</Badge>
          </div>
        )}
      </Link>

      {/* Event Details */}
      <div className="p-5">
        <div className="space-y-3 text-sm text-muted">
          <div className="flex items-center gap-2">
            <CalendarDays
              size={17}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>{formattedDate}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin
              size={17}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>{event.venue}</span>
          </div>

          <div className="flex items-center gap-2">
            <Ticket
              size={17}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>{event.price}</span>
          </div>
        </div>

        <h3 className="mt-5 text-xl font-bold text-heading transition group-hover:text-primary">
          {event.title}
        </h3>

        <p className="mt-3 line-clamp-2 text-sm leading-7 text-body">
          {event.excerpt}
        </p>

        <Link
          href={`/events/${event.slug}`}
          className={`
            mt-5 inline-flex items-center gap-2
            text-sm font-semibold text-primary
            transition hover:gap-3
            ${focusStyles}
          `}
        >
          View Event
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
