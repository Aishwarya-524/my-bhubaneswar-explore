
"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import { mapLocations } from "@/data/mapLocations";

interface MapLocationListProps {
  activeCategory: string;
}

export default function MapLocationList({
  activeCategory,
}: MapLocationListProps) {
  const filteredLocations = mapLocations.filter(
    (location) =>
      activeCategory === "all" ||
      location.category === activeCategory
  );

  return (
    <div className="h-full rounded-2xl border border-border bg-white p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-heading">
          Explore Locations
        </h2>

        <p
          className="mt-2 text-sm text-muted"
          aria-live="polite"
          aria-atomic="true"
        >
          {filteredLocations.length} locations available
        </p>
      </div>

      <div className="max-h-[450px] space-y-4 overflow-y-auto pr-2">
        {filteredLocations.map((location) => (
          <div
            key={location.id}
            className="rounded-xl border border-border p-4 transition hover:border-primary hover:shadow-sm"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-primary">
                <MapPin
                  size={20}
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0 flex-1">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                  {location.category}
                </span>

                <h3 className="mt-1 font-bold text-heading">
                  {location.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-body">
                  {location.description}
                </p>

                <Link
                  href={location.href}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  View Details
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        ))}

        {filteredLocations.length === 0 && (
          <p className="py-10 text-center text-sm text-muted">
            No locations found.
          </p>
        )}
      </div>
    </div>
  );
}
