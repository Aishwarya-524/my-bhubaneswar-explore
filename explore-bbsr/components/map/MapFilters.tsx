
"use client";

interface MapFiltersProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { label: "All Locations", value: "all" },
  { label: "Temples", value: "temples" },
  { label: "Heritage", value: "heritage" },
  { label: "Nature", value: "nature" },
  { label: "Shopping", value: "shopping" },
];

export default function MapFilters({
  activeCategory,
  onCategoryChange,
}: MapFiltersProps) {
  return (
    <div
      className="flex flex-wrap gap-3"
      role="group"
      aria-label="Filter map locations by category"
    >
      {categories.map((category) => {
        const isActive =
          activeCategory === category.value;

        return (
          <button
            key={category.value}
            type="button"
            onClick={() =>
              onCategoryChange(category.value)
            }
            aria-pressed={isActive}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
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
