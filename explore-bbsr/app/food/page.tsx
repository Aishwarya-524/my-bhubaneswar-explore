
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Utensils,
} from "lucide-react";

import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";
import Badge from "@/components/ui/Badge";
import FoodGrid from "@/components/food/FoodGrid";

export const metadata: Metadata = {
  title: "Odia Food & Local Cuisine in Bhubaneswar",
  description:
    "Explore Bhubaneswar's food experiences, including traditional Odia cuisine, Dahibara Aloodum, Chhena Poda, street food and local dining options.",
  openGraph: {
    title: "Odia Food & Local Cuisine in Bhubaneswar | ExploreBBSR",
    description:
      "Discover traditional Odia flavours, popular street food and local food experiences in Bhubaneswar.",
    type: "website",
  },
};

const foodCategories = [
  {
    name: "Odia Cuisine",
    description: "Explore traditional flavours and authentic Odia dishes.",
    icon: "🍛",
    href: "#food-list",
  },
  {
    name: "Street Food",
    description: "Discover popular local snacks and street-side favourites.",
    icon: "🥘",
    href: "#food-list",
  },
  {
    name: "Restaurants",
    description: "Find restaurants for lunch, dinner and family dining.",
    icon: "🍽️",
    href: "#food-list",
  },
  {
    name: "Cafes",
    description: "Explore coffee shops and comfortable cafe spaces.",
    icon: "☕",
    href: "/cafes",
  },
];

function FoodLoading() {
  return (
    <section className="section-padding">
      <Container size="xl">
        <p className="text-center text-muted">
          Loading food listings...
        </p>
      </Container>
    </section>
  );
}

export default function FoodPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-orange-50 py-20 sm:py-28">
        <Container size="xl">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="primary">Explore Local Food</Badge>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-heading sm:text-5xl lg:text-6xl">
              Taste the Flavours of{" "}
              <span className="text-primary">Bhubaneswar</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-body sm:text-lg">
              Discover traditional Odia cuisine, delicious street food
              and restaurants that make Bhubaneswar special.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <ButtonLink href="#food-categories" size="lg">
                Explore Categories
                <ArrowRight size={18} aria-hidden="true" />
              </ButtonLink>

              <ButtonLink
                href="/places"
                variant="outline"
                size="lg"
              >
                Explore City
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Food Categories */}
      <section
        id="food-categories"
        className="section-padding bg-white"
      >
        <Container size="xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-heading">
              Explore Food Categories
            </h2>

            <p className="mt-3 text-body">
              Choose what you would like to discover.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {foodCategories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group rounded-2xl border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-3xl"
                  aria-hidden="true"
                >
                  {category.icon}
                </div>

                <h3 className="mt-5 text-lg font-bold text-heading transition-colors group-hover:text-primary">
                  {category.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-body">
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
            ))}
          </div>
        </Container>
      </section>

      {/* Food Discovery Introduction */}
      <section className="section-padding bg-secondary">
        <Container size="xl">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-primary">
              <Utensils size={30} aria-hidden="true" />
            </div>

            <h2 className="mt-6 text-3xl font-bold text-heading">
              Discover Local Food
            </h2>

            <p className="mt-4 leading-8 text-body">
              From traditional Odia meals to popular street food,
              explore the culinary experiences of Bhubaneswar.
            </p>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted">
              <MapPin
                size={16}
                className="text-primary"
                aria-hidden="true"
              />
              Bhubaneswar, Odisha
            </div>
          </div>
        </Container>
      </section>

      {/* Food Listings */}
      <div id="food-list">
        <Suspense fallback={<FoodLoading />}>
          <FoodGrid />
        </Suspense>
      </div>
    </main>
  );
}
