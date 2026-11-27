
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import type { Cafe as ApiCafe } from "@/lib/cafeApi";
import type { Cafe as LocalCafe } from "@/data/cafes";

type CafeCardProps = {
  cafe: ApiCafe | LocalCafe;
};

const categoryLabels: Record<
  ApiCafe["category"] | LocalCafe["category"],
  string
> = {
  coffee: "Coffee Shop",
  bakery: "Bakery",
  dessert: "Desserts",
  restaurant: "Restaurant",
  rooftop: "Rooftop Cafe",
  modern: "Modern Cafe",
  desserts: "Desserts & Bakery",
};

export default function CafeCard({ cafe }: CafeCardProps) {
  return (
    <Card
      padding="none"
      hover
      className="group overflow-hidden"
    >
      <Link
        href={`/cafes/${cafe.slug}`}
        aria-label={`View details about ${cafe.name}`}
        className="
          block rounded-2xl
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-primary
          focus-visible:ring-offset-2
        "
      >
        <div className="relative h-56 overflow-hidden bg-gray-200">
          <Image
            src={cafe.image || "/images/cafe-placeholder.png"}
            alt={`Illustrative image for ${cafe.name}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute left-4 top-4">
            <Badge variant="primary">
              {categoryLabels[cafe.category]}
            </Badge>
          </div>

          {cafe.featured && (
            <div className="absolute right-4 top-4">
              <Badge variant="success">
                Featured
              </Badge>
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
            <span>{cafe.location}</span>
          </div>

          <h3 className="text-xl font-bold text-heading transition-colors group-hover:text-primary">
            {cafe.name}
          </h3>

          <p className="mt-3 min-h-16 text-sm leading-7 text-body">
            {cafe.shortDescription}
          </p>

          <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
            <span>View Details</span>
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </Card>
  );
}
