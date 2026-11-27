
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Utensils } from "lucide-react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import type { Food } from "@/lib/foodApi";

interface FoodCardProps {
  food: Food;
}

const categoryLabels: Record<Food["category"], string> = {
  odia: "Odia Cuisine",
  "street-food": "Street Food",
  restaurant: "Restaurants",
  sweets: "Sweets",
  snacks: "Snacks",
};

export default function FoodCard({ food }: FoodCardProps) {
  return (
    <Card
      padding="none"
      hover
      className="group overflow-hidden"
    >
      <Link
        href={`/food/${food.slug}`}
        aria-label={`Explore details about ${food.name}`}
        className="
          block rounded-2xl
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-primary
          focus-visible:ring-offset-2
        "
      >
        <div className="relative h-56 overflow-hidden bg-gray-200">
          {food.image ? (
            <Image
              src={food.image}
              alt={`Illustrative image for ${food.name}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Utensils size={40} className="text-muted" />
            </div>
          )}

          <div className="absolute left-4 top-4">
            <Badge variant="primary">
              {categoryLabels[food.category]}
            </Badge>
          </div>

          {food.featured && (
            <div className="absolute right-4 top-4">
              <Badge variant="warning">Featured</Badge>
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="mb-3 flex items-center gap-2 text-sm text-muted">
            <MapPin
              size={15}
              className="shrink-0 text-primary"
              aria-hidden="true"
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
            <span>Explore Details</span>
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </Card>
  );
}
