
"use client";

import { useEffect, useState } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Newspaper, ArrowRight } from "lucide-react";

import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsCard from "@/components/news/NewsCard";
import NewsGrid from "@/components/news/NewsGrid";

import {
  getNewsArticles,
  type NewsArticle,
} from "@/lib/newsApi";

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getNewsArticles();

        setArticles(response.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load news articles."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const publishedArticles = articles.filter(
    (article) => article.status === "published"
  );

  const featuredArticles = publishedArticles.filter(
    (article) => article.featured
  );

  return (
    <>
      {/* Hero Section */}
      <section className="bg-orange-50 py-16 sm:py-20">
        <Container size="xl">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="primary">
              ExploreBBSR News
            </Badge>

            <div className="mx-auto mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-primary">
              <Newspaper size={32} aria-hidden="true" />
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-heading sm:text-5xl lg:text-6xl">
              Latest News &{" "}
              <span className="text-primary">
                City Updates
              </span>
            </h1>

            <p className="mt-6 text-base leading-8 text-body sm:text-lg">
              Stay informed about Bhubaneswar's culture,
              tourism, community activities and city developments.
            </p>
          </div>
        </Container>
      </section>

      {/* Featured News */}
      {featuredArticles.length > 0 && (
        <section className="section-padding bg-white">
          <Container size="xl">
            <SectionHeading
              title="Featured Stories"
              subtitle="Discover selected stories from around Bhubaneswar."
            />

            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {featuredArticles.map((article) => (
                <NewsCard
                  key={article._id}
                  article={article}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* All News */}
      <section className="section-padding bg-secondary">
        <Container size="xl">
          <SectionHeading
            title="Explore All News"
            subtitle="Browse published stories by category."
          />

          {loading ? (
            <div
              className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              role="status"
              aria-label="Loading news articles"
            >
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-80 animate-pulse rounded-2xl bg-gray-200"
                />
              ))}
              <span className="sr-only">
                Loading news articles...
              </span>
            </div>
          ) : error ? (
            <div
              className="mt-10 rounded-2xl border border-red-200 bg-white p-8 text-center"
              role="alert"
            >
              <h3 className="text-xl font-bold text-heading">
                Unable to Load News
              </h3>
              <p className="mt-3 text-sm text-body">
                {error}
              </p>
            </div>
          ) : publishedArticles.length > 0 ? (
            <div className="mt-10">
              <NewsGrid articles={publishedArticles} />
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-border bg-white px-6 py-16 text-center">
              <Newspaper
                size={42}
                className="mx-auto text-primary"
                aria-hidden="true"
              />

              <h3 className="mt-5 text-xl font-bold text-heading">
                No Published News Yet
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-body">
                We're preparing stories about Bhubaneswar.
                Please check back when new articles are published.
              </p>

              <Link
                href="/places"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
              >
                Explore Places
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
