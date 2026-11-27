
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  Landmark,
  Trees,
  Building2,
  ShoppingBag,
  Compass,
  ArrowRight,
} from "lucide-react";

import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeading from "@/components/ui/SectionHeading";
import PlacesGrid from "@/components/places/PlacesGrid";

export const metadata: Metadata = {
  title: "Places to Visit in Bhubaneswar",
  description:
    "Discover places to visit in Bhubaneswar, including ancient temples, heritage monuments, peaceful gardens, parks and popular shopping destinations.",
  openGraph: {
    title: "Places to Visit in Bhubaneswar | ExploreBBSR",
    description:
      "Explore Bhubaneswar's temples, heritage sites, nature attractions and shopping destinations.",
    type: "website",
  },
};

const categories = [
  {
    name: "Temples",
    description: "Discover ancient temples and spiritual landmarks.",
    icon: Landmark,
    href: "/places?category=temples",
  },
  {
    name: "Heritage",
    description: "Explore historical monuments and archaeological sites.",
    icon: Building2,
    href: "/places?category=heritage",
  },
  {
    name: "Nature",
    description: "Find peaceful gardens, parks and natural attractions.",
    icon: Trees,
    href: "/places?category=nature",
  },
  {
    name: "Shopping",
    description: "Explore local markets and shopping destinations.",
    icon: ShoppingBag,
    href: "/places?category=shopping",
  },
];

function PlacesLoading() {
  return (
    <section className="py-16">
      <Container>
        <div className="text-center text-sm text-body">
          Loading places...
        </div>
      </Container>
    </section>
  );
}

export default function PlacesPage() {
  return (
    <>
      <section className="bg-orange-50 py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-primary shadow-sm">
              <Compass size={16} aria-hidden="true" />
              Explore Bhubaneswar
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-heading sm:text-5xl lg:text-6xl">
              Discover Amazing
              <span className="block text-primary">
                Places in Bhubaneswar
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-body sm:text-lg">
              From magnificent ancient temples to peaceful green spaces,
              discover the places that make the Temple City special.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href="#categories" size="lg">
                Explore Categories
                <ArrowRight size={18} aria-hidden="true" />
              </ButtonLink>

              <ButtonLink
                href="/map"
                size="lg"
                variant="outline"
              >
                View City Map
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section id="categories" className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            title="Explore by Category"
            subtitle="Choose what you would like to discover in Bhubaneswar."
            centered
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  href={category.href}
                  key={category.name}
                  className="group rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon size={28} aria-hidden="true" />
                  </div>

                  <h2 className="text-xl font-bold text-heading">
                    {category.name}
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-body">
                    {category.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                    Explore
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <Suspense fallback={<PlacesLoading />}>
        <PlacesGrid />
      </Suspense>
    </>
  );
}
