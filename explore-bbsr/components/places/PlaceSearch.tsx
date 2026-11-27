
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function PlaceSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentQuery = searchParams.get("search") || "";

  const [query, setQuery] = useState(currentQuery);

  // Keep the input synchronized with URL changes,
  // including browser Back and Forward navigation.
  useEffect(() => {
    setQuery(currentQuery);
  }, [currentQuery]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const params = new URLSearchParams(searchParams.toString());

    if (query.trim()) {
      params.set("search", query.trim());
    } else {
      params.delete("search");
    }

    const queryString = params.toString();

    router.push(queryString ? `/places?${queryString}` : "/places");
  };

  const clearSearch = () => {
    setQuery("");

    const params = new URLSearchParams(searchParams.toString());
    params.delete("search");

    const queryString = params.toString();

    router.push(queryString ? `/places?${queryString}` : "/places");
  };

  return (
    <form
      onSubmit={handleSearch}
      role="search"
      className="mx-auto flex w-full max-w-2xl items-center gap-3 rounded-xl border border-border bg-white p-2 shadow-sm focus-within:border-primary"
    >
      <Search
        size={21}
        className="ml-3 shrink-0 text-primary"
        aria-hidden="true"
      />

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search temples, heritage sites, locations..."
        aria-label="Search places in Bhubaneswar"
        className="min-w-0 flex-1 bg-transparent py-3 text-sm text-heading outline-none placeholder:text-muted"
      />

      {query && (
        <button
          type="button"
          onClick={clearSearch}
          aria-label="Clear search"
          className="rounded-lg p-2 text-muted transition-colors hover:bg-secondary hover:text-heading"
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}

      <button
        type="submit"
        className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
      >
        Search
      </button>
    </form>
  );
}
