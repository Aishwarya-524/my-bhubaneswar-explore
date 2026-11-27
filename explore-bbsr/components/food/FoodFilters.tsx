
"use client";

import { useRouter, useSearchParams } from "next/navigation";

const categories = [
  { label: "All Food", value: "all" },
  { label: "Odia Cuisine", value: "odia" },
  { label: "Street Food", value: "street-food" },
  { label: "Restaurants", value: "restaurants" },
];

export default function FoodFilters() {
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

    router.push(queryString ? `/food?${queryString}` : "/food");
  };

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {categories.map((category) => {
        const isActive = activeCategory === category.value;

        return (
          <button
            key={category.value}
            type="button"
            onClick={() => handleFilter(category.value)}
            aria-pressed={isActive}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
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
