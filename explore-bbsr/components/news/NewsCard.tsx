
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";

import type { NewsArticle } from "@/lib/newsApi";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface NewsCardProps {
  article: NewsArticle;
}

const categoryLabels: Record<string, string> = {
  "city-updates": "City Updates",
  culture: "Culture",
  tourism: "Tourism",
  community: "Community",
};

export default function NewsCard({ article }: NewsCardProps) {
  return (
    <Card padding="none" hover>
      <div className="group overflow-hidden rounded-2xl">
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={article.image}
            alt={`Illustrative image for ${article.title}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute left-4 top-4">
            <Badge variant="primary">
              {categoryLabels[article.category]}
            </Badge>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {article.featured && (
            <Badge variant="warning">
              Featured Article
            </Badge>
          )}

          <div className="mt-3 flex items-center gap-2 text-xs text-muted">
            <CalendarDays
              size={15}
              aria-hidden="true"
            />

            <span>
              {article.publishedAt
                ? new Date(article.publishedAt).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }
                  )
                : "Draft article"}
            </span>
          </div>

          <h3 className="mt-3 text-xl font-bold leading-snug text-heading">
            {article.title}
          </h3>

          <p className="mt-3 text-sm leading-7 text-body">
            {article.excerpt}
          </p>

          <Link
            href={`/news/${article.slug}`}
            className="
              mt-5 inline-flex items-center gap-2
              rounded-sm text-sm font-semibold text-primary
              transition hover:gap-3
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-primary
              focus-visible:ring-offset-2
            "
          >
            Read More
            <ArrowRight
              size={17}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </Card>
  );
}
