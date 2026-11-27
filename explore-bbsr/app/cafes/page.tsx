
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Coffee,
  MapPin,
  CakeSlice,
  Utensils,
} from "lucide-react";

import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";
import Badge from "@/components/ui/Badge";
import CafeGrid from "@/components/cafes/CafeGrid";

export const metadata: Metadata = {
  title: "Cafes & Coffee Shops in Bhubaneswar",
  description:
    "Explore cafe experiences in Bhubaneswar, including coffee shops, modern cafés, bakeries, desserts and relaxing places to spend time.",
  openGraph: {
    title: "Cafes & Coffee Shops in Bhubaneswar | ExploreBBSR",
    description:
      "Discover coffee shops, contemporary cafes and dessert experiences across Bhubaneswar.",
    type: "website",
  },
};

const cafeCategories = [
  {
    name: "Coffee Shops",
    description:
      "Explore welcoming spaces for coffee, conversations and relaxing breaks.",
    icon: Coffee,
    href: "/cafes?category=coffee",
  },
  {
    name: "Modern Cafes",
    description:
      "Discover contemporary cafe experiences and refreshing beverages.",
    icon: Utensils,
    href: "/cafes?category=modern",
  },
  {
    name: "Desserts & Bakeries",
    description:
      "Find sweet treats, bakery favourites and delicious desserts.",
    icon: CakeSlice,
    href: "/cafes?category=desserts",
  },
];

function CafeLoading() {
  return (
    <div className="section-padding text-center text-muted">
      Loading cafe experiences...
    </div>
  );
}

export default function CafesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-orange-50 py-20 sm:py-28">
        <Container size="xl">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="primary">
              Explore Bhubaneswar
            </Badge>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-heading sm:text-5xl lg:text-6xl">
              Discover Cafes in{" "}
              <span className="text-primary">
                Bhubaneswar
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-body sm:text-lg">
              Find cosy coffee corners, modern cafes and delightful
              dessert destinations. Explore places to relax, work
              and spend quality time.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <ButtonLink href="#categories" size="lg">
                Explore Categories
                <ArrowRight
                  size={18}
                  className="ml-2"
                  aria-hidden="true"
                />
              </ButtonLink>

              <ButtonLink
                href="/places"
                variant="outline"
                size="lg"
              >
                Explore the City
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Introduction */}
      <section className="bg-white py-16 sm:py-20">
        <Container size="xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Badge variant="primary">
                Cafe Culture
              </Badge>

              <h2 className="mt-5 text-3xl font-bold text-heading sm:text-4xl">
                Your Guide to Cafe Experiences
              </h2>

              <p className="mt-5 leading-8 text-body">
                Bhubaneswar offers different kinds of cafe
                experiences, from coffee breaks and casual
                conversations to desserts and relaxed dining.
              </p>

              <p className="mt-4 leading-8 text-body">
                Explore our cafe categories and discover places
                that match your mood and preferences.
              </p>

              <div className="mt-7 flex items-center gap-3 text-sm font-medium text-primary">
                <MapPin size={19} aria-hidden="true" />
                <span>
                  Explore café experiences across Bhubaneswar
                </span>
              </div>
            </div>

            <div className="relative h-72 overflow-hidden rounded-3xl sm:h-96">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=85&w=1000&auto=format&fit=crop')",
                }}
                role="img"
                aria-label="Illustrative coffee shop image"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Cafe Categories */}
      <section
        id="categories"
        className="bg-secondary py-16 sm:py-20"
      >
        <Container size="xl">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="primary">
              Explore Categories
            </Badge>

            <h2 className="mt-5 text-3xl font-bold text-heading sm:text-4xl">
              Find Your Perfect Cafe
            </h2>

            <p className="mt-4 leading-7 text-body">
              Browse different cafe experiences in Bhubaneswar.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {cafeCategories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.name}
                  href={category.href}
                  className="group rounded-2xl border border-border bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100 text-primary">
                    <Icon size={27} aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-heading transition-colors group-hover:text-primary">
                    {category.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-body">
                    {category.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary">
                    Explore Category
                    <ArrowRight
                      size={17}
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

      {/* Cafe Listings with Search and Filters */}
      <Suspense fallback={<CafeLoading />}>
        <CafeGrid />
      </Suspense>
    </>
  );
}
