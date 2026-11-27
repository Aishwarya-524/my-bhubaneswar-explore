
import Link from "next/link";
import {
  MapPin,
  Utensils,
  Coffee,
  Newspaper,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import type { SearchItem, SearchCategory } from "@/data/search";
import { searchCategoryLabels } from "@/data/search";

interface SearchResultsProps {
  results: SearchItem[];
  query: string;
}

const categoryIcons: Record<SearchCategory, typeof MapPin> = {
  places: MapPin,
  food: Utensils,
  cafes: Coffee,
  news: Newspaper,
  events: CalendarDays,
};

export default function SearchResults({
  results,
  query,
}: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <EmptyState
        title="No results found"
        description={`We couldn't find anything matching "${query}". Try another keyword or explore a category.`}
        actionLabel="Explore all places"
        actionHref="/places"
      />
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Search Results
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Found {results.length} {results.length === 1 ? "result" : "results"}
          {" "}for "{query}"
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((item) => {
          const Icon = categoryIcons[item.category];

          return (
            <Link
              href={item.href}
              key={`${item.category}-${item.id}`}
              className="group rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-4"
            >
              <Card hover padding="lg">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1.5 text-xs font-semibold text-orange-700">
                    <Icon size={14} aria-hidden="true" />
                    {searchCategoryLabels[item.category]}
                  </span>

                  <ArrowRight
                    size={18}
                    className="text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-orange-600"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>

                {item.location && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={15} aria-hidden="true" />
                    {item.location}
                  </div>
                )}
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
