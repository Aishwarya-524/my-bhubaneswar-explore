
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Bus,
  TrainFront,
  Plane,
  Car,
  MapPin,
} from "lucide-react";
import Link from "next/link";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import TransportCard from "@/components/transport/TransportCard";
import TransportFilters from "@/components/transport/TransportFilters";

import {
  getTransportOptions,
  getFeaturedTransport,
  type TransportOption,
  type TransportCategory,
} from "@/lib/transportApi";

type ActiveCategory = "all" | TransportCategory;

const transportCategories = [
  {
    name: "Public Bus",
    description: "Explore public bus transportation around the city.",
    value: "bus" as const,
    icon: Bus,
  },
  {
    name: "Railway",
    description: "Find information about railway connectivity.",
    value: "railway" as const,
    icon: TrainFront,
  },
  {
    name: "Airport",
    description: "Discover air travel connectivity.",
    value: "airport" as const,
    icon: Plane,
  },
  {
    name: "Local Transport",
    description: "Learn about local travel options.",
    value: "local" as const,
    icon: Car,
  },
];

export default function TransportPage() {
  const [activeCategory, setActiveCategory] =
    useState<ActiveCategory>("all");

  const [transportOptions, setTransportOptions] = useState<
    TransportOption[]
  >([]);

  const [featuredTransport, setFeaturedTransport] = useState<
    TransportOption[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTransport = async () => {
      try {
        setLoading(true);
        setError("");

        const [allResponse, featuredResponse] = await Promise.all([
          getTransportOptions(),
          getFeaturedTransport(),
        ]);

        setTransportOptions(allResponse.data);
        setFeaturedTransport(featuredResponse.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load transport options."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTransport();
  }, []);

  const filteredTransport = useMemo(() => {
    return transportOptions.filter((transport) => {
      return (
        activeCategory === "all" ||
        transport.category === activeCategory
      );
    });
  }, [transportOptions, activeCategory]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-50 py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="primary">Explore Bhubaneswar</Badge>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-heading md:text-6xl">
              Getting Around{" "}
              <span className="text-primary">Bhubaneswar</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-body md:text-lg">
              Discover bus, railway, airport and local transport
              options to help you plan your journey around the
              Temple City.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="#transport-options"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Explore Transport
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <Link
                href="/map"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 font-semibold text-heading transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <MapPin size={18} aria-hidden="true" />
                View City Map
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Transport Categories */}
      <section className="section-padding">
        <Container>
          <SectionHeading
            title="Explore Transport Categories"
            subtitle="Choose a transport category to learn about different ways to travel around Bhubaneswar."
            centered
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {transportCategories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.value;

              return (
                <button
                  key={category.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category.value)}
                  className="group rounded-2xl border border-border bg-white p-6 text-left transition hover:-translate-y-1 hover:border-primary hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Icon size={25} aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-heading group-hover:text-primary">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-body">
                    {category.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Explore
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Featured Transport */}
      {activeCategory === "all" && !loading && !error && (
        <section className="bg-secondary section-padding">
          <Container>
            <SectionHeading
              title="Featured Transport Options"
              subtitle="Start with these important transport connections in Bhubaneswar."
              centered
            />

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredTransport.map((transport) => (
                <TransportCard
                  key={transport._id ?? transport.id ?? transport.slug}
                  transport={transport}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* All Transport Options */}
      <section
        id="transport-options"
        className="section-padding scroll-mt-24"
      >
        <Container>
          <SectionHeading
            title="All Transport Options"
            subtitle="Find useful information about travelling to and around Bhubaneswar."
            centered
          />

          <div className="mt-8">
            <TransportFilters
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-body" aria-live="polite">
              Showing{" "}
              <span className="font-bold text-heading">
                {filteredTransport.length}
              </span>{" "}
              transport options
            </p>

            {activeCategory !== "all" && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveCategory("all")}
              >
                Clear Filter
              </Button>
            )}
          </div>

          {loading ? (
            <div className="mt-10 rounded-2xl border border-border bg-secondary p-10 text-center">
              <p className="text-body">Loading transport options...</p>
            </div>
          ) : error ? (
            <div
              className="mt-10 rounded-2xl border border-red-200 bg-red-50 p-10 text-center"
              role="alert"
            >
              <h3 className="text-xl font-bold text-heading">
                Unable to Load Transport Options
              </h3>
              <p className="mt-2 text-body">{error}</p>
            </div>
          ) : filteredTransport.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredTransport.map((transport) => (
                <TransportCard
                  key={transport._id ?? transport.id ?? transport.slug}
                  transport={transport}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-border bg-secondary p-10 text-center">
              <h3 className="text-xl font-bold text-heading">
                No Transport Options Found
              </h3>
              <p className="mt-2 text-body">
                Please select another category.
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* Travel Information Notice */}
      <section className="pb-16">
        <Container>
          <div className="rounded-2xl border border-orange-200 bg-orange-50 p-6 md:p-8">
            <h2 className="text-lg font-bold text-heading">
              Important Travel Information
            </h2>
            <p className="mt-3 text-sm leading-7 text-body">
              Transport routes, schedules, fares and availability
              may change. Always check the relevant official
              transport provider before travelling. This page
              provides general discovery information, not live
              transport updates.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
