
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Utensils,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import {
  getFeaturedFood,
  type Food,
} from "@/lib/foodApi";

const categoryLabels: Record<Food["category"], string> = {
  odia: "Odia Food",
  "street-food": "Street Food",
  restaurant: "Dining",
  sweets: "Sweets",
  snacks: "Snacks",
};

export default function FeaturedFood() {
  const [featuredFood, setFeaturedFood] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeaturedFood = async () => {
      try {
        const response = await getFeaturedFood();
        setFeaturedFood(response.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load featured food."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedFood();
  }, []);

  return (
    <section className="bg-secondary py-16 sm:py-20">
      <Container size="xl">
        <SectionHeading
          title="Taste the Flavours of Bhubaneswar"
          subtitle="Discover local cuisine, street food and dining experiences across the city."
          linkText="Explore all food"
          linkHref="/food"
        />

        {loading ? (
          <p className="mt-10 text-center text-muted">
            Loading featured food...
          </p>
        ) : error ? (
          <p className="mt-10 text-center text-red-600">
            {error}
          </p>
        ) : featuredFood.length === 0 ? (
          <p className="mt-10 text-center text-muted">
            No featured food items available.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredFood.map((food) => (
              <Card
                key={food._id}
                padding="none"
                hover
                className="group overflow-hidden"
              >
                <Link
                  href={`/food/${food.slug}`}
                  className="block"
                >
                  <div className="relative h-56 overflow-hidden bg-gray-200">
                    {food.image ? (
                      <div
                        className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{
                          backgroundImage: `url('${food.image}')`,
                        }}
                        role="img"
                        aria-label={`Food image for ${food.name}`}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Utensils
                          size={40}
                          className="text-muted"
                        />
                      </div>
                    )}

                    <div className="absolute left-4 top-4">
                      <Badge variant="primary">
                        {categoryLabels[food.category]}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="mb-3 flex items-center gap-2 text-sm text-muted">
                      <MapPin
                        size={15}
                        className="shrink-0 text-primary"
                      />
                      <span>{food.location}</span>
                    </div>

                    <h3 className="text-xl font-bold text-heading transition-colors group-hover:text-primary">
                      {food.name}
                    </h3>

                    <p className="mt-3 min-h-16 text-sm leading-7 text-body">
                      {food.shortDescription || food.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                      <Utensils size={17} />
                      <span>Explore food</span>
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
