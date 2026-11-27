
"use client";

import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";

import Container from "@/components/ui/Container";
import SearchResults from "@/components/search/SearchResults";
import {
  getSearchItems,
  searchItemsFromApi,
  searchCategoryLabels,
  type SearchItem,
  type SearchCategory,
} from "@/lib/searchApi";

const categories: Array<"all" | SearchCategory> = [
  "all",
  "places",
  "food",
  "cafes",
  "news",
  "events",
];

export default function SearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlQuery = searchParams.get("q") ?? "";
  const urlCategory = searchParams.get("category") ?? "all";

  const validCategory = categories.includes(
    urlCategory as "all" | SearchCategory
  )
    ? (urlCategory as "all" | SearchCategory)
    : "all";

  const [query, setQuery] = useState(urlQuery);
  const [activeCategory, setActiveCategory] = useState<
    "all" | SearchCategory
  >(validCategory);

  const [items, setItems] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch search data from backend
  useEffect(() => {
    let isMounted = true;

    const fetchSearchItems = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getSearchItems();

        if (isMounted) {
          setItems(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load search results."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSearchItems();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    setQuery(urlQuery);
    setActiveCategory(validCategory);
  }, [urlQuery, validCategory]);

  const updateUrl = (
    nextQuery: string,
    nextCategory: "all" | SearchCategory
  ) => {
    const params = new URLSearchParams(searchParams.toString());

    if (nextQuery.trim()) {
      params.set("q", nextQuery.trim());
    } else {
      params.delete("q");
    }

    if (nextCategory !== "all") {
      params.set("category", nextCategory);
    } else {
      params.delete("category");
    }

    const queryString = params.toString();

    router.replace(
      queryString ? `/search?${queryString}` : "/search",
      { scroll: false }
    );
  };

  const handleCategoryChange = (
    category: "all" | SearchCategory
  ) => {
    setActiveCategory(category);
    updateUrl(query, category);
  };

  const filteredResults = useMemo(() => {
    return searchItemsFromApi(items, query, activeCategory);
  }, [items, query, activeCategory]);

  const hasQuery = query.trim().length > 0;

  const handleClearSearch = () => {
    setQuery("");
    updateUrl("", activeCategory);
  };

  return (
    <section className="section-padding">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="relative">
            <Search
              size={22}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />

            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                updateUrl(event.target.value, activeCategory);
              }}
              placeholder="Search temples, food, cafes, news..."
              aria-label="Search across ExploreBBSR"
              aria-describedby="search-helper"
              className="w-full rounded-2xl border border-gray-200 bg-white py-5 pl-14 pr-14 text-base text-gray-800 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
            />

            {query && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear search"
                className="absolute right-5 top-1/2 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                <X size={20} aria-hidden="true" />
              </button>
            )}
          </div>

          <p
            id="search-helper"
            className="mt-3 text-sm text-gray-500"
          >
            Search across places, food, cafes, news and events in Bhubaneswar.
          </p>
        </div>

        <div className="mt-12">
          <div
            className="mb-8 flex flex-wrap gap-3"
            role="group"
            aria-label="Filter search results by category"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={isActive}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 ${
                    isActive
                      ? "bg-orange-600 text-white shadow-sm"
                      : "border border-gray-200 bg-white text-gray-600 hover:border-orange-300 hover:text-orange-600"
                  }`}
                >
                  {category === "all"
                    ? "All Categories"
                    : searchCategoryLabels[category]}
                </button>
              );
            })}
          </div>

          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-52 animate-pulse rounded-2xl bg-gray-100"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center">
              <h2 className="text-lg font-bold text-red-700">
                Unable to load search data
              </h2>
              <p className="mt-2 text-sm text-red-600">{error}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-5 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
              >
                Try Again
              </button>
            </div>
          ) : hasQuery ? (
            <>
              <p
                className="sr-only"
                aria-live="polite"
                aria-atomic="true"
              >
                {filteredResults.length} search results found.
              </p>

              <SearchResults
                results={filteredResults}
                query={query.trim()}
              />
            </>
          ) : (
            <div className="rounded-2xl bg-gray-50 px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                <Search size={28} aria-hidden="true" />
              </div>

              <h2 className="mt-6 text-xl font-bold text-gray-900">
                Start Exploring Bhubaneswar
              </h2>

              <p className="mx-auto mt-3 max-w-md text-gray-600">
                Enter a keyword above to find places, local food experiences,
                cafes, news and events.
              </p>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
