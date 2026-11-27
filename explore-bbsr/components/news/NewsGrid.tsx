
"use client";

import { useState } from "react";
import { Newspaper } from "lucide-react";

import type { NewsArticle, NewsCategory } from "@/lib/newsApi";
import NewsCard from "@/components/news/NewsCard";
import NewsSearch from "@/components/news/NewsSearch";

interface NewsGridProps {
  articles: NewsArticle[];
}

const categoryOptions: {
  label: string;
  value: "all" | NewsCategory;
}[] = [
  { label: "All News", value: "all" },
  { label: "City Updates", value: "city-updates" },
  { label: "Culture", value: "culture" },
  { label: "Tourism", value: "tourism" },
  { label: "Community", value: "community" },
];

export default function NewsGrid({ articles }: NewsGridProps) {
  const [activeCategory, setActiveCategory] = useState<
    "all" | NewsCategory
  >("all");

  const [searchTerm, setSearchTerm] = useState("");

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "all" ||
      article.category === activeCategory;

    const searchText = searchTerm.trim().toLowerCase();

    const matchesSearch =
      searchText === "" ||
      article.title.toLowerCase().includes(searchText) ||
      article.excerpt.toLowerCase().includes(searchText) ||
      article.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Search */}
      <div className="mx-auto max-w-2xl">
        <NewsSearch
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
      </div>

      {/* Category Filters */}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {categoryOptions.map((category) => {
          const isActive = activeCategory === category.value;

          return (
            <button
              key={category.value}
              type="button"
              onClick={() => setActiveCategory(category.value)}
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

      {/* Results Count */}
      <div className="mt-8">
        <p className="text-sm text-muted">
          Showing{" "}
          <span className="font-semibold text-heading">
            {filteredArticles.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-heading">
            {articles.length}
          </span>{" "}
          articles
        </p>
      </div>

      {/* News Cards */}
      {filteredArticles.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <NewsCard
              key={article._id}
              article={article}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-border bg-white px-6 py-16 text-center">
          <Newspaper
            size={42}
            className="mx-auto text-primary"
          />

          <h3 className="mt-5 text-xl font-bold text-heading">
            No Articles Found
          </h3>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-body">
            We couldn't find any articles matching your search.
            Try another keyword or change the category.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setActiveCategory("all");
            }}
            className="mt-6 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
