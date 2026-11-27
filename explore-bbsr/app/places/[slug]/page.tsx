
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import {
  getPlaceBySlug,
  getPlaces,
} from "@/lib/placeApi";
import type { Place } from "@/lib/placeApi";



interface PlaceDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const categoryLabels: Record<string, string> = {
  temples: "Temple",
  heritage: "Heritage",
  nature: "Nature",
  shopping: "Shopping",
};

async function PlaceDetailsContent({
  params,
}: PlaceDetailsPageProps) {
  const { slug } = await params;

  let place: Place;

  try {
    const response = await getPlaceBySlug(slug);
    place = response.data;
  } catch {
    notFound();
  }

  let relatedPlaces: Place[] = [];

  try {
    const response = await getPlaces();

    relatedPlaces = response.data
      .filter(
        (item) =>
          item.category === place.category &&
          item.slug !== place.slug
      )
      .slice(0, 3);
  } catch {
    relatedPlaces = [];
  }

  return (
    <div className="pb-16">
      <section className="bg-secondary py-8 sm:py-12">
        <Container>
          <Link
            href="/places"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-body transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to Places
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Badge variant="primary">
                {categoryLabels[place.category] || place.category}
              </Badge>

              <h1 className="mt-5 text-3xl font-bold leading-tight text-heading sm:text-4xl lg:text-5xl">
                {place.name}
              </h1>

              <p className="mt-5 flex items-center gap-2 text-sm text-body">
                <MapPin
                  size={19}
                  className="shrink-0 text-primary"
                  aria-hidden="true"
                />
                {place.location}, Bhubaneswar
              </p>

              <p className="mt-6 max-w-xl text-base leading-8 text-body">
                {place.description}
              </p>

              <Link
                href="/places"
                className="mt-8 inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
              >
                Explore More Places
              </Link>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary shadow-lg">
              {place.image && (
                <Image
                  src={place.image}
                  alt={`Illustrative image of ${place.name}`}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-heading sm:text-3xl">
              About {place.name}
            </h2>

            <p className="mt-4 leading-8 text-body">
              {place.description}
            </p>

            <div className="mt-8 rounded-xl border border-border bg-white p-5">
              <h3 className="font-semibold text-heading">
                Location Information
              </h3>

              <p className="mt-3 flex items-center gap-2 text-sm text-body">
                <MapPin
                  size={18}
                  className="text-primary"
                  aria-hidden="true"
                />
                {place.location}, Bhubaneswar, Odisha
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-bold text-heading">
                What to Explore
              </h3>

              <ul className="mt-4 space-y-3">
                {place.highlights.map((highlight, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm text-body"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-primary"
                    >
                      ✓
                    </span>

                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {relatedPlaces.length > 0 && (
        <section className="border-t border-border bg-secondary py-12 sm:py-16">
          <Container>
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Discover More
              </p>

              <h2 className="mt-2 text-2xl font-bold text-heading sm:text-3xl">
                Related Places
              </h2>

              <p className="mt-3 text-sm text-body">
                Explore more destinations in the same category.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPlaces.map((relatedPlace) => (
                <Link
                  key={relatedPlace._id}
                  href={`/places/${relatedPlace.slug}`}
                  aria-label={`View details about ${relatedPlace.name}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                >
                  <div className="relative h-52 overflow-hidden bg-secondary">
                    {relatedPlace.image && (
                      <Image
                        src={relatedPlace.image}
                        alt={`Illustrative image of ${relatedPlace.name}`}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="p-5">
                    <Badge variant="primary">
                      {categoryLabels[relatedPlace.category] ||
                        relatedPlace.category}
                    </Badge>

                    <h3 className="mt-3 text-lg font-bold text-heading group-hover:text-primary">
                      {relatedPlace.name}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-body">
                      {relatedPlace.shortDescription ||
                        relatedPlace.description}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      View Details
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </div>
  );
}

function PlaceDetailsLoading() {
  return (
    <section className="py-20">
      <Container>
        <p
          className="text-center text-sm text-body"
          role="status"
          aria-live="polite"
        >
          Loading place details...
        </p>
      </Container>
    </section>
  );
}

export default function PlaceDetailsPage({
  params,
}: PlaceDetailsPageProps) {
  return (
    <Suspense fallback={<PlaceDetailsLoading />}>
      <PlaceDetailsContent params={params} />
    </Suspense>
  );
}

export async function generateMetadata({
  params,
}: PlaceDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const response = await getPlaceBySlug(slug);
    const place = response.data;

    const title = `${place.name} – Places to Visit in Bhubaneswar`;

    const description =
      place.description ||
      `Discover ${place.name} in Bhubaneswar, Odisha with ExploreBBSR.`;

    return {
      title,
      description,
      openGraph: {
        title: `${place.name} | ExploreBBSR`,
        description,
        type: "article",
        images: place.image ? [place.image] : [],
      },
    };
  } catch {
    return {
      title: "Place Not Found",
      description:
        "The requested place could not be found on ExploreBBSR.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }
}
