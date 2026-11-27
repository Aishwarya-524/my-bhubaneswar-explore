
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import EmptyState from "@/components/ui/EmptyState";
import FoodCard from "@/components/food/FoodCard";
import FoodFilters from "@/components/food/FoodFilters";
import FoodSearch from "@/components/food/FoodSearch";

import { getFood, type Food } from "@/lib/foodApi";

export default function FoodGrid() {
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") || "all";
  const searchQuery = searchParams.get("search") || "";

  const [foodPlaces, setFoodPlaces] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const response = await getFood();
        setFoodPlaces(response.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load food items."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFood();
  }, []);

  const filteredFood = foodPlaces.filter((food) => {
    const matchesCategory =
      activeCategory === "all" ||
      food.category === activeCategory;

    const searchableText = [
      food.name,
      food.description,
      food.shortDescription || "",
      food.location,
      food.category,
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
          title="Explore Food in Bhubaneswar"
          subtitle="Discover traditional Odia dishes, street-food favourites and dining experiences."
        />

        <div className="mt-8">
          <FoodSearch />
        </div>

        <div className="mt-6">
          <FoodFilters />
        </div>

        {loading ? (
          <p className="mt-6 text-sm text-muted">
            Loading food items...
          </p>
        ) : error ? (
          <p className="mt-6 text-sm text-red-600">
            {error}
          </p>
        ) : (
          <>
            <p className="mt-6 text-sm text-muted">
              Showing {filteredFood.length} of {foodPlaces.length} food items
            </p>

            {filteredFood.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {filteredFood.map((food) => (
                  <FoodCard key={food._id} food={food} />
                ))}
              </div>
            ) : (
              <div className="mt-8">
                <EmptyState
                  title="No food items found"
                  description="We couldn't find any food items matching your search or selected category. Try another search term or explore all food options."
                  actionLabel="Explore all food"
                  actionHref="/food"
                />
              </div>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
