
import { LoaderCircle, MapPin } from "lucide-react";

export default function Loading() {
  return (
    <main
      className="flex min-h-[60vh] items-center justify-center bg-white px-6"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50">
          <MapPin
            size={32}
            className="text-primary"
            aria-hidden="true"
          />
        </div>

        <LoaderCircle
          size={28}
          className="animate-spin text-primary"
          aria-hidden="true"
        />

        <h2 className="mt-4 text-lg font-bold text-gray-900">
          Loading ExploreBBSR
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Getting everything ready for your exploration...
        </p>

        <span className="sr-only">Loading page content</span>
      </div>
    </main>
  );
}
