
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  CalendarDays,
  Newspaper,
} from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import {
  getNewsBySlug,
  type NewsArticle,
} from "@/lib/newsApi";

interface NewsDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const categoryLabels: Record<string, string> = {
  "city-updates": "City Updates",
  culture: "Culture",
  tourism: "Tourism",
  community: "Community",
};

async function fetchPublishedArticle(
  slug: string
): Promise<NewsArticle | null> {
  try {
    const response = await getNewsBySlug(slug);
    return response.data;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await fetchPublishedArticle(slug);

  if (!article) {
    return {
      title: "News Article Not Found",
      description:
        "The requested news article could not be found on ExploreBBSR.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const category =
    categoryLabels[article.category] || "News";

  return {
    title: `${article.title} | Bhubaneswar News`,
    description:
      article.excerpt ||
      `Read the latest ${category} story about Bhubaneswar on ExploreBBSR.`,
    openGraph: {
      title: `${article.title} | ExploreBBSR`,
      description: article.excerpt,
      type: "article",
      images: article.image ? [article.image] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title} | ExploreBBSR`,
      description: article.excerpt,
      images: article.image ? [article.image] : [],
    },
  };
}

async function NewsDetailContent({
  params,
}: NewsDetailPageProps) {
  const { slug } = await params;
  const article = await fetchPublishedArticle(slug);

  if (!article) {
    notFound();
  }

  return (
    <article>
      <section className="bg-orange-50 py-14 sm:py-20">
        <Container size="lg">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-body transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to News
          </Link>

          <div className="mt-8">
            <Badge variant="primary">
              {categoryLabels[article.category] || "News"}
            </Badge>

            <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-body sm:text-lg">
              {article.excerpt}
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-muted">
              <CalendarDays size={17} aria-hidden="true" />

              {article.publishedAt
                ? new Date(article.publishedAt).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }
                  )
                : "Publication date unavailable"}
            </div>
          </div>
        </Container>
      </section>

      {article.image && (
        <section className="bg-white pt-10">
          <Container size="lg">
            <div className="relative h-[260px] overflow-hidden rounded-2xl sm:h-[400px] lg:h-[500px]">
              <Image
                src={article.image}
                alt={`Illustrative image for the news article: ${article.title}`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </Container>
        </section>
      )}

      <section className="section-padding bg-white">
        <Container size="lg">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-3 border-b border-border pb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-primary">
                <Newspaper size={22} aria-hidden="true" />
              </div>

              <div>
                <p className="font-semibold text-heading">
                  {article.author || "ExploreBBSR Editorial Team"}
                </p>
                <p className="text-xs text-muted">
                  Explore the stories of Bhubaneswar
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              {article.content.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-8 text-body"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 border-t border-border pt-8">
              <Link
                href="/news"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <ArrowLeft size={17} aria-hidden="true" />
                Back to All News
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </article>
  );
}

function NewsDetailLoading() {
  return (
    <section className="py-20">
      <Container size="lg">
        <p className="text-center text-sm text-body">
          Loading news article...
        </p>
      </Container>
    </section>
  );
}

export default function NewsDetailPage({
  params,
}: NewsDetailPageProps) {
  return (
    <Suspense fallback={<NewsDetailLoading />}>
      <NewsDetailContent params={params} />
    </Suspense>
  );
}
