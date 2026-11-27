
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import EmptyState from "@/components/ui/EmptyState";
import CafeCard from "@/components/cafes/CafeCard";
import CafeFilters from "@/components/cafes/CafeFilters";
import CafeSearch from "@/components/cafes/CafeSearch";

import { getCafes } from "@/lib/cafeApi";
import type { Cafe } from "@/lib/cafeApi";

export default function CafeGrid() {
  const searchParams = useSearchParams();

  const [cafes, setCafes] = useState<Cafe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const activeCategory = searchParams.get("category") || "all";
  const searchQuery = searchParams.get("search") || "";

  // Fetch cafes from backend
  useEffect(() => {
    const fetchCafes = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getCafes();
        setCafes(response.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load cafes."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCafes();
  }, []);

  // Filter cafes using URL search parameters
  const filteredCafes = cafes.filter((cafe) => {
    const matchesCategory =
      activeCategory === "all" ||
      cafe.category === activeCategory;

    const searchableText = [
      cafe.name,
      cafe.description,
      cafe.shortDescription || "",
      cafe.location,
      cafe.category.replace("-", " "),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(
      searchQuery.trim().toLowerCase()
    );

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="section-padding bg-white">
      <Container size="xl">
        <SectionHeading
          title="Explore Cafes in Bhubaneswar"
          subtitle="Discover coffee experiences, modern cafe spaces and dessert destinations."
        />

        <div className="mt-8">
          <CafeSearch />
        </div>

        <div className="mt-6">
          <CafeFilters />
        </div>

        {loading ? (
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-80 animate-pulse rounded-2xl bg-gray-100"
              />
            ))}
          </div>
        ) : error ? (
          <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-semibold text-red-700">
              Unable to load cafes
            </p>

            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>
          </div>
        ) : (
          <>
            <p className="mt-6 text-sm text-muted">
              Showing {filteredCafes.length} of {cafes.length} cafe experiences
            </p>

            {filteredCafes.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCafes.map((cafe) => (
                  <CafeCard key={cafe._id} cafe={cafe} />
                ))}
              </div>
            ) : (
              <div className="mt-8">
                <EmptyState
                  title="No cafes found"
                  description="We couldn't find any café experiences matching your search or selected category. Try another search term or explore all cafes."
                  actionLabel="Explore all cafes"
                  actionHref="/cafes"
                />
              </div>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
