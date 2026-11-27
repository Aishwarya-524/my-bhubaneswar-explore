
"use client";

import type { EventCategory } from "@/data/events";

interface EventFiltersProps {
  activeCategory: "all" | EventCategory;
  onCategoryChange: (category: "all" | EventCategory) => void;
}

const categoryOptions: {
  label: string;
  value: "all" | EventCategory;
}[] = [
  { label: "All Events", value: "all" },
  { label: "Cultural", value: "cultural" },
  { label: "Music", value: "music" },
  { label: "Food", value: "food" },
  { label: "Community", value: "community" },
  { label: "Exhibitions", value: "exhibition" },
];

export default function EventFilters({
  activeCategory,
  onCategoryChange,
}: EventFiltersProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {categoryOptions.map((category) => {
        const isActive = activeCategory === category.value;

        return (
          <button
            key={category.value}
            type="button"
            onClick={() => onCategoryChange(category.value)}
            aria-pressed={isActive}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              isActive
                ? "bg-primary text-white shadow-sm"
                : "border border-border bg-white text-body hover:border-primary hover:text-primary"
            }`}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
