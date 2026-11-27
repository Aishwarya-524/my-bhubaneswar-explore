
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bus,
  TrainFront,
  Plane,
  Car,
  MapPin,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import TransportCard from "@/components/transport/TransportCard";

import {
  getTransportBySlug,
  getTransportOptions,
  type TransportCategory,
  type TransportOption,
} from "@/lib/transportApi";

interface TransportDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const categoryIcons = {
  bus: Bus,
  railway: TrainFront,
  airport: Plane,
  local: Car,
};

const transportCategoryLabels: Record<TransportCategory, string> = {
  bus: "Bus",
  railway: "Railway",
  airport: "Airport",
  local: "Local Transport",
};

export async function generateMetadata({
  params,
}: TransportDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const response = await getTransportBySlug(slug);
    const transport = response.data;

    const category = transportCategoryLabels[transport.category];

    const title = `${transport.name} – ${category} in Bhubaneswar`;

    const description =
      transport.description ||
      `Explore information about ${transport.name} and ${category.toLowerCase()} options in Bhubaneswar with ExploreBBSR.`;

    return {
      title,
      description,
      openGraph: {
        title: `${transport.name} | ExploreBBSR`,
        description,
        type: "article",
        images: transport.image ? [transport.image] : [],
      },
      twitter: {
        card: "summary_large_image",
        title: `${transport.name} | ExploreBBSR`,
        description,
        images: transport.image ? [transport.image] : [],
      },
    };
  } catch {
    return {
      title: "Transport Option Not Found",
      description:
        "The requested transport information could not be found on ExploreBBSR.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }
}

function TransportLoading() {
  return (
    <section
      className="section-padding"
      role="status"
      aria-live="polite"
      aria-label="Loading transport details"
    >
      <Container>
        <div aria-hidden="true" className="animate-pulse space-y-6">
          <div className="h-8 w-48 rounded bg-gray-200" />
          <div className="h-16 w-3/4 rounded bg-gray-200" />
          <div className="h-64 rounded-2xl bg-gray-200" />
          <div className="h-6 w-full rounded bg-gray-200" />
        </div>
        <span className="sr-only">Loading transport details...</span>
      </Container>
    </section>
  );
}

async function TransportDetailContent({
  params,
}: TransportDetailPageProps) {
  const { slug } = await params;

  let transport;

  try {
    const response = await getTransportBySlug(slug);
    transport = response.data;
  } catch {
    notFound();
  }

  const CategoryIcon = categoryIcons[transport.category];

  let relatedTransport: TransportOption[] = [];

  try {
    const response = await getTransportOptions();

    relatedTransport = response.data
      .filter(
        (item) =>
          item.category === transport.category &&
          item.slug !== transport.slug
      )
      .slice(0, 3);
  } catch {
    relatedTransport = [];
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-secondary py-12 md:py-16">
        <Container>
          <Link
            href="/transport"
            className="inline-flex items-center gap-2 text-sm font-semibold text-body transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Back to Transport
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Badge variant="primary">
                {transportCategoryLabels[transport.category]}
              </Badge>

              <h1 className="mt-5 text-4xl font-extrabold leading-tight text-heading md:text-5xl">
                {transport.name}
              </h1>

              <div className="mt-5 flex items-center gap-2 text-sm text-body">
                <MapPin
                  size={18}
                  className="text-primary"
                  aria-hidden="true"
                />
                {transport.location}
              </div>

              <p className="mt-6 text-base leading-8 text-body">
                {transport.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/map"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                >
                  View City Map
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <Link
                  href="/transport"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 font-semibold text-heading transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                >
                  All Transport
                </Link>
              </div>
            </div>

            <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-2xl bg-orange-50 shadow-lg md:h-96">
              {transport.image ? (
                <Image
                  src={transport.image}
                  alt={`Illustrative image for ${transport.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <CategoryIcon
                  size={100}
                  strokeWidth={1.2}
                  className="text-primary"
                  aria-hidden="true"
                />
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Transport Highlights */}
      <section className="section-padding">
        <Container>
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-heading md:text-3xl">
                Transport Information
              </h2>

              <p className="mt-4 leading-8 text-body">
                Learn about this transport option and consider
                the following points when planning your journey
                around Bhubaneswar.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {transport.highlights.map((highlight) => (
                  <Card key={highlight} padding="md">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        size={21}
                        className="mt-0.5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <p className="text-sm leading-6 text-body">
                        {highlight}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <aside>
              <Card padding="lg">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary"
                >
                  <CategoryIcon size={25} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-heading">
                  {transportCategoryLabels[transport.category]}
                </h3>

                <p className="mt-3 text-sm leading-7 text-body">
                  Explore this transport category to learn about
                  available travel options in Bhubaneswar.
                </p>

                <Link
                  href="/transport"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                >
                  Explore All Options
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </Card>
            </aside>
          </div>
        </Container>
      </section>

      {/* Useful Official Links */}
      {transport.usefulLinks.length > 0 && (
        <section className="bg-secondary section-padding">
          <Container>
            <h2 className="text-2xl font-bold text-heading md:text-3xl">
              Useful Official Links
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-body">
              Use these external resources to check additional
              travel information. Availability and information
              are managed by the respective providers.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {transport.usefulLinks.map((link) => (
                <Card key={link.url} padding="lg">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-heading">
                        {link.label}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-body">
                        {link.description}
                      </p>
                    </div>

                    <ExternalLink
                      size={20}
                      className="shrink-0 text-primary"
                      aria-hidden="true"
                    />
                  </div>

                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${link.label} website (opens in a new tab)`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                  >
                    Visit Website
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Travel Notice */}
      <section className="pb-16 pt-12">
        <Container>
          <div className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
            <h2 className="font-bold text-heading">
              Before You Travel
            </h2>

            <p className="mt-3 text-sm leading-7 text-body">
              Routes, schedules, fares and availability may
              change. Confirm current information with the
              official provider before beginning your journey.
              ExploreBBSR does not provide live transport updates.
            </p>
          </div>
        </Container>
      </section>

      {/* Related Transport */}
      {relatedTransport.length > 0 && (
        <section className="section-padding bg-secondary">
          <Container>
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-heading md:text-3xl">
                Related Transport Options
              </h2>

              <p className="mt-3 text-body">
                Explore other options in the same transport
                category.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedTransport.map((item) => (
                <TransportCard
                  key={item._id ?? item.id ?? item.slug}
                  transport={item}
                />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}

export default function TransportDetailPage({
  params,
}: TransportDetailPageProps) {
  return (
    <Suspense fallback={<TransportLoading />}>
      <TransportDetailContent params={params} />
    </Suspense>
  );
}
