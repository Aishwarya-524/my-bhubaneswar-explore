
"use client";

import { useRouter, useSearchParams } from "next/navigation";

const categories = [
  { label: "All Places", value: "all" },
  { label: "Temples", value: "temples" },
  { label: "Heritage", value: "heritage" },
  { label: "Nature", value: "nature" },
  { label: "Shopping", value: "shopping" },
];

export default function PlaceFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedCategory = searchParams.get("category") || "all";

  const handleFilter = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }

    const queryString = params.toString();

    router.push(queryString ? `/places?${queryString}` : "/places");
  };

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {categories.map((category) => {
        const isActive = selectedCategory === category.value;

        return (
          <button
            key={category.value}
            type="button"
            onClick={() => handleFilter(category.value)}
            aria-pressed={isActive}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
              isActive
                ? "border-primary bg-primary text-white shadow-md"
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
