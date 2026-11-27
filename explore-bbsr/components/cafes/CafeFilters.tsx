
"use client";

import { useRouter, useSearchParams } from "next/navigation";

const filters = [
  { label: "All Cafes", value: "all" },
  { label: "Coffee Shops", value: "coffee" },
  { label: "Modern Cafes", value: "modern" },
  { label: "Desserts & Bakery", value: "desserts" },
];

export default function CafeFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") || "all";

  const handleFilter = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }

    const queryString = params.toString();

    router.push(
      queryString ? `/cafes?${queryString}` : "/cafes",
      { scroll: false }
    );
  };

  return (
    <div className="flex flex-wrap gap-3">
      {filters.map((filter) => {
        const isActive = activeCategory === filter.value;

        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => handleFilter(filter.value)}
            aria-pressed={isActive}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
              isActive
                ? "border-primary bg-primary text-white"
                : "border-border bg-white text-body hover:border-primary hover:text-primary"
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
