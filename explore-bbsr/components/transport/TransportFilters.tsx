
"use client";

import type { TransportCategory } from "@/data/transport";

interface TransportFiltersProps {
  activeCategory: "all" | TransportCategory;
  onCategoryChange: (category: "all" | TransportCategory) => void;
}

const categories: {
  label: string;
  value: "all" | TransportCategory;
}[] = [
  { label: "All Transport", value: "all" },
  { label: "Bus", value: "bus" },
  { label: "Railway", value: "railway" },
  { label: "Airport", value: "airport" },
  { label: "Local Transport", value: "local" },
];

export default function TransportFilters({
  activeCategory,
  onCategoryChange,
}: TransportFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => {
        const isActive = activeCategory === category.value;

        return (
          <button
            key={category.value}
            type="button"
            onClick={() => onCategoryChange(category.value)}
            aria-pressed={isActive}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
              isActive
                ? "border-primary bg-primary text-white"
                : "border-border bg-white text-body hover:border-primary hover:text-primary"
            }`}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
