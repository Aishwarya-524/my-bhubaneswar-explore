"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";

export default function CafeSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const searchQuery = searchParams.get("search") || "";

  const [search, setSearch] = useState(searchQuery);

  // Synchronize the input with URL changes.
  useEffect(() => {
    setSearch(searchQuery);
  }, [searchQuery]);

  const handleSearch = (value: string) => {
    setSearch(value);

    const params = new URLSearchParams(searchParams.toString());

    if (value.trim()) {
      params.set("search", value.trim());
    } else {
      params.delete("search");
    }

    const queryString = params.toString();

    router.replace(
      queryString ? `/cafes?${queryString}` : "/cafes",
      { scroll: false }
    );
  };

  const clearSearch = () => {
    handleSearch("");
  };

  return (
    <div className="relative w-full">
      <div className="relative">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />

        <input
          type="search"
          value={search}
          onChange={(event) => handleSearch(event.target.value)}
          placeholder="Search cafés, coffee, desserts..."
          aria-label="Search cafes"
          className="w-full rounded-xl border border-border bg-white py-4 pl-12 pr-12 text-sm text-heading outline-none transition focus:border-primary focus:ring-2 focus:ring-orange-100"
        />

        {search && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-primary"
          >
            <X size={19} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
