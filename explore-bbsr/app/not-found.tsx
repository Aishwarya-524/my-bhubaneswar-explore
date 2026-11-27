
import Link from "next/link";
import { MapPin, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-white px-6 py-16">
      <div className="mx-auto max-w-lg text-center">
        <div className="mb-6 text-8xl font-extrabold tracking-tight text-primary">
          404
        </div>

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50">
          <MapPin
            size={38}
            className="text-primary"
            aria-hidden="true"
          />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-gray-900">
          Oops! Page Not Found
        </h1>

        <p className="mt-4 text-base leading-7 text-gray-600">
          Looks like you've taken an unexpected turn!
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <Link
            href="/search"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <Search size={17} />
            Explore Search
          </Link>
        </div>
      </div>
    </main>
  );
}
