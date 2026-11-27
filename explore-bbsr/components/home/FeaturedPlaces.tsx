
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Landmark,
  MapPin,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import { getFeaturedPlaces } from "@/lib/placeApi";
import type { Place } from "@/lib/placeApi";

const categoryLabels: Record<string, string> = {
  temples: "Temple",
  heritage: "Heritage",
  nature: "Nature",
  shopping: "Shopping",
};

export default function FeaturedPlaces() {
  const [featuredPlaces, setFeaturedPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchFeaturedPlaces() {
      try {
        setLoading(true);
        setError("");

        const response = await getFeaturedPlaces();
        setFeaturedPlaces(response.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load featured places."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchFeaturedPlaces();
  }, []);

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container size="xl">
        <SectionHeading
          title="Explore Popular Places"
          subtitle="Discover the temples, heritage sites and remarkable destinations of Bhubaneswar."
          linkText="Explore all places"
          linkHref="/places"
        />

        {loading ? (
          <div className="mt-10 py-12 text-center text-body">
            Loading featured places...
          </div>
        ) : error ? (
          <div className="mt-10 rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-semibold text-red-700">
              Failed to load featured places
            </p>
            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>
          </div>
        ) : featuredPlaces.length === 0 ? (
          <div className="mt-10 py-12 text-center text-body">
            No featured places available right now.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPlaces.map((place) => (
              <Card
                key={place._id}
                padding="none"
                hover
                className="group overflow-hidden"
              >
                <Link
                  href={`/places/${place.slug}`}
                  className="block"
                >
                  <div className="relative h-56 overflow-hidden bg-gray-200">
                    {place.image && (
                      <div
                        className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{
                          backgroundImage: `url('${place.image}')`,
                        }}
                        role="img"
                        aria-label={`Illustrative image for ${place.name}`}
                      />
                    )}

                    <div className="absolute left-4 top-4">
                      <Badge variant="primary">
                        {categoryLabels[place.category] ||
                          place.category}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="mb-3 flex items-center gap-2 text-sm text-muted">
                      <MapPin
                        size={15}
                        className="shrink-0 text-primary"
                      />
                      <span>{place.location}</span>
                    </div>

                    <h3 className="text-xl font-bold text-heading transition-colors group-hover:text-primary">
                      {place.name}
                    </h3>

                    <p className="mt-3 min-h-16 text-sm leading-7 text-body">
                      {place.shortDescription || place.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                      <Landmark size={17} />
                      <span>Discover place</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
