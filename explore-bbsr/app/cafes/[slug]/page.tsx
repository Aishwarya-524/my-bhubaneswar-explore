
import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Coffee,
  CheckCircle,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import CafeCard from "@/components/cafes/CafeCard";

import {
  getCafeBySlug,
  getCafes,
} from "@/lib/cafeApi";

import type { Cafe } from "@/lib/cafeApi";

interface CafeDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const categoryLabels: Record<Cafe["category"], string> = {
  coffee: "Coffee Shop",
  bakery: "Bakery",
  dessert: "Desserts & Bakery",
  restaurant: "Restaurant",
  rooftop: "Rooftop Café",
};

const placeholderImage = "/images/cafe-placeholder.png";

// SEO Metadata
export async function generateMetadata({
  params,
}: CafeDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const response = await getCafeBySlug(slug);
    const cafe = response.data;

    const title = `${cafe.name} – Café Experiences in Bhubaneswar`;

    const description =
      cafe.description ||
      `Explore ${cafe.name} in Bhubaneswar, Odisha, with ExploreBBSR.`;

    return {
      title,
      description,
      openGraph: {
        title: `${cafe.name} | ExploreBBSR`,
        description,
        type: "article",
        images: cafe.image ? [cafe.image] : [],
      },
    };
  } catch {
    return {
      title: "Cafe Experience Not Found",
      description:
        "The requested cafe experience could not be found on ExploreBBSR.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }
}

// Loading Skeleton
function CafeLoading() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-secondary py-6">
        <Container size="xl">
          <div className="h-5 w-36 animate-pulse rounded bg-gray-200" />
        </Container>
      </section>

      <section className="py-16">
        <Container size="xl">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="h-72 animate-pulse rounded-3xl bg-gray-200 sm:h-96" />

            <div className="space-y-5">
              <div className="h-8 w-32 animate-pulse rounded bg-gray-200" />
              <div className="h-12 w-3/4 animate-pulse rounded bg-gray-200" />
              <div className="h-5 w-1/2 animate-pulse rounded bg-gray-200" />
              <div className="h-24 w-full animate-pulse rounded bg-gray-200" />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

// Cafe Details
async function CafeDetailsContent({
  params,
}: CafeDetailsPageProps) {
  const { slug } = await params;

  let cafe: Cafe;

  try {
    const response = await getCafeBySlug(slug);
    cafe = response.data;
  } catch {
    notFound();
  }

  // Fetch related cafes
  let relatedCafes: Cafe[] = [];

  try {
    const response = await getCafes();

    relatedCafes = response.data
      .filter(
        (item) =>
          item.category === cafe.category &&
          item.slug !== cafe.slug
      )
      .slice(0, 3);
  } catch {
    relatedCafes = [];
  }

  return (
    <>
      {/* Back Navigation */}
      <section className="bg-secondary py-6">
        <Container size="xl">
          <Link
            href="/cafes"
            className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary transition hover:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to Cafés
          </Link>
        </Container>
      </section>

      {/* Cafe Hero */}
      <section className="bg-white py-12 sm:py-16">
        <Container size="xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="relative h-72 overflow-hidden rounded-3xl bg-gray-100 sm:h-96">
              <Image
                src={cafe.image || placeholderImage}
                alt={`Illustrative image for ${cafe.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div>
              <div className="flex flex-wrap gap-3">
                <Badge variant="primary">
                  {categoryLabels[cafe.category]}
                </Badge>

                {cafe.featured && (
                  <Badge variant="success">
                    Featured
                  </Badge>
                )}
              </div>

              <h1 className="mt-6 text-3xl font-extrabold text-heading sm:text-4xl lg:text-5xl">
                {cafe.name}
              </h1>

              <div className="mt-5 flex items-center gap-2 text-sm text-muted">
                <MapPin
                  size={18}
                  className="text-primary"
                  aria-hidden="true"
                />
                <span>{cafe.location}</span>
              </div>

              <p className="mt-6 leading-8 text-body">
                {cafe.description}
              </p>

              <div className="mt-7 flex items-center gap-3 text-primary">
                <Coffee size={21} aria-hidden="true" />
                <span className="text-sm font-semibold">
                  Explore café experiences
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* About Cafe */}
      <section className="bg-secondary py-16 sm:py-20">
        <Container size="xl">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-heading sm:text-3xl">
                About This Experience
              </h2>

              <p className="mt-5 leading-8 text-body">
                {cafe.description}
              </p>

              <div className="mt-7 flex items-center gap-3 text-sm text-muted">
                <MapPin
                  size={18}
                  className="text-primary"
                  aria-hidden="true"
                />
                <span>{cafe.location}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-7">
              <h2 className="text-2xl font-bold text-heading">
                Highlights
              </h2>

              <div className="mt-6 space-y-4">
                {(cafe.highlights || []).map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle
                      size={19}
                      className="shrink-0 text-primary"
                      aria-hidden="true"
                    />

                    <span className="text-sm text-body">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Cafes */}
      {relatedCafes.length > 0 && (
        <section className="section-padding bg-white">
          <Container size="xl">
            <div className="mb-10">
              <Badge variant="primary">
                You May Also Like
              </Badge>

              <h2 className="mt-4 text-3xl font-bold text-heading sm:text-4xl">
                Related Café Experiences
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-body">
                Explore more café experiences from the same category
                and discover something new in Bhubaneswar.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCafes.map((relatedCafe) => (
                <CafeCard
                  key={relatedCafe._id}
                  cafe={relatedCafe}
                />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}

// Main Page
export default function CafeDetailsPage({
  params,
}: CafeDetailsPageProps) {
  return (
    <Suspense fallback={<CafeLoading />}>
      <CafeDetailsContent params={params} />
    </Suspense>
  );
}
