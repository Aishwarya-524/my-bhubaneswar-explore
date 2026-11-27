
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import EmptyState from "@/components/ui/EmptyState";
import PlaceCard from "@/components/places/PlaceCard";
import PlaceFilters from "@/components/places/PlaceFilters";
import PlaceSearch from "@/components/places/PlaceSearch";

import { getPlaces } from "@/lib/placeApi";
import type { Place } from "@/lib/placeApi";

export default function PlacesGrid() {
  const searchParams = useSearchParams();

  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const selectedCategory = searchParams.get("category") || "all";
  const searchQuery = (searchParams.get("search") || "").trim().toLowerCase();

  useEffect(() => {
    async function fetchPlaces() {
      try {
        setLoading(true);
        setError("");

        const response = await getPlaces();
        setPlaces(response.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load places."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchPlaces();
  }, []);

  const filteredPlaces = places.filter((place) => {
    const matchesCategory =
      selectedCategory === "all" ||
      place.category === selectedCategory;

    const matchesSearch =
      !searchQuery ||
      place.name.toLowerCase().includes(searchQuery) ||
      place.description.toLowerCase().includes(searchQuery) ||
      place.location.toLowerCase().includes(searchQuery) ||
      place.category.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          title="Popular Places to Visit"
          subtitle="Explore some of the most interesting destinations in and around Bhubaneswar."
        />

        <div className="mt-8">
          <PlaceSearch />
        </div>

        <div className="mt-6">
          <PlaceFilters />
        </div>

        {loading ? (
          <div className="mt-10 py-12 text-center text-body">
            Loading places...
          </div>
        ) : error ? (
          <div className="mt-10 rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-semibold text-red-700">
              Failed to load places
            </p>
            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>
          </div>
        ) : (
          <>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-body">
                Showing <strong>{filteredPlaces.length}</strong> places
              </p>

              <p className="text-sm font-medium capitalize text-primary">
                {selectedCategory === "all"
                  ? "All Categories"
                  : selectedCategory}
              </p>
            </div>

            {filteredPlaces.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredPlaces.map((place) => (
                  <PlaceCard key={place._id} place={place} />
                ))}
              </div>
            ) : (
              <div className="mt-8">
                <EmptyState
                  title="No places found"
                  description="We couldn't find any places matching your search or selected category. Try another search term or clear your filters."
                  actionLabel="Explore all places"
                  actionHref="/places"
                />
              </div>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
