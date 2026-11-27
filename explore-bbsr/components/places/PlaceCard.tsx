
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";

import type { Place } from "@/lib/placeApi";
import Badge from "@/components/ui/Badge";

interface PlaceCardProps {
  place: Place;
}

const categoryLabels: Record<Place["category"], string> = {
  temples: "Temple",
  heritage: "Heritage",
  nature: "Nature",
  shopping: "Shopping",
};

const focusStyles = `
  rounded-sm
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-primary
  focus-visible:ring-offset-2
`;

export default function PlaceCard({ place }: PlaceCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/places/${place.slug}`}
        className={`relative block h-56 overflow-hidden bg-secondary ${focusStyles}`}
        aria-label={`View details about ${place.name}`}
      >
        {place.image && (
          <Image
            src={place.image}
            alt={`Illustrative image for ${place.name}`}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        <div className="absolute left-4 top-4">
          <Badge variant="primary">
            {categoryLabels[place.category]}
          </Badge>
        </div>

        {place.featured && (
          <div className="absolute right-4 top-4">
            <Badge variant="warning">
              Featured
            </Badge>
          </div>
        )}
      </Link>

      <div className="p-5">
        <h2 className="text-xl font-bold text-heading transition-colors group-hover:text-primary">
          {place.name}
        </h2>

        <div className="mt-3 flex items-center gap-2 text-sm text-muted">
          <MapPin
            size={16}
            className="shrink-0 text-primary"
            aria-hidden="true"
          />
          <span>{place.location}</span>
        </div>

        <p className="mt-3 min-h-12 text-sm leading-6 text-body">
          {place.shortDescription || place.description}
        </p>

        <Link
          href={`/places/${place.slug}`}
          className={`
            mt-5 inline-flex items-center gap-2
            text-sm font-semibold text-primary
            hover:text-primary-dark
            ${focusStyles}
          `}
        >
          View Details
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
