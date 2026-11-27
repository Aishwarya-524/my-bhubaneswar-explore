
import Link from "next/link";
import { SearchX } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function EmptyState({
  title = "No results found",
  description = "We couldn't find anything matching your search. Try changing your search or filters.",
  actionLabel = "Explore all places",
  actionHref = "/places",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-white px-6 py-12 text-center shadow-sm sm:px-10">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
        <SearchX
          size={30}
          className="text-primary"
          aria-hidden="true"
        />
      </div>

      <h3 className="mb-2 text-xl font-bold text-gray-900">
        {title}
      </h3>

      <p className="mb-6 max-w-md text-sm leading-6 text-gray-600">
        {description}
      </p>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
