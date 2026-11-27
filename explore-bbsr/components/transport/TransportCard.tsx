
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Bus,
  TrainFront,
  Plane,
  Car,
} from "lucide-react";

import type { TransportOption } from "@/lib/transportApi";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface TransportCardProps {
  transport: TransportOption;
}

const categoryIcons = {
  bus: Bus,
  railway: TrainFront,
  airport: Plane,
  local: Car,
};

const categoryLabels = {
  bus: "Bus",
  railway: "Railway",
  airport: "Airport",
  local: "Local Transport",
};

export default function TransportCard({
  transport,
}: TransportCardProps) {
  const CategoryIcon = categoryIcons[transport.category];

  return (
    <Card padding="none" hover className="group overflow-hidden">
      {/* Transport Image */}
      <Link
        href={`/transport/${transport.slug}`}
        aria-label={`Explore ${transport.name}`}
        className="relative block h-56 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
      >
        {transport.image ? (
          <Image
            src={transport.image}
            alt={`Illustrative image for ${transport.name}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-orange-50">
            <CategoryIcon
              size={64}
              strokeWidth={1.3}
              className="text-primary"
              aria-hidden="true"
            />
          </div>
        )}

        <div className="absolute left-4 top-4">
          <Badge variant="primary">
            {categoryLabels[transport.category]}
          </Badge>
        </div>

        {transport.featured && (
          <div className="absolute right-4 top-4">
            <Badge variant="warning">Featured</Badge>
          </div>
        )}
      </Link>

      {/* Transport Details */}
      <div className="p-5">
        <div className="flex items-center gap-2 text-sm text-muted">
          <MapPin
            size={17}
            className="shrink-0 text-primary"
            aria-hidden="true"
          />
          <span>{transport.location}</span>
        </div>

        <div className="mt-4 flex items-center gap-2 text-primary">
          <CategoryIcon size={20} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wide">
            {categoryLabels[transport.category]}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-heading transition group-hover:text-primary">
          {transport.name}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-7 text-body">
          {transport.shortDescription}
        </p>

        <Link
          href={`/transport/${transport.slug}`}
          aria-label={`Explore details about ${transport.name}`}
          className="mt-5 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary transition hover:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Explore Details
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
