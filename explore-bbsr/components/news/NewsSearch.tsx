
"use client";

import { Search, X } from "lucide-react";

interface NewsSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export default function NewsSearch({
  searchTerm,
  onSearchChange,
}: NewsSearchProps) {
  return (
    <div className="relative w-full">
      <Search
        size={20}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
      />

      <input
        type="search"
        value={searchTerm}
        onChange={(event) =>
          onSearchChange(event.target.value)
        }
        placeholder="Search news articles..."
        aria-label="Search news articles"
        className="h-12 w-full rounded-xl border border-border bg-white pl-12 pr-12 text-sm text-heading outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-orange-100"
      />

      {searchTerm && (
        <button
          type="button"
          onClick={() => onSearchChange("")}
          aria-label="Clear search"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-primary"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}
