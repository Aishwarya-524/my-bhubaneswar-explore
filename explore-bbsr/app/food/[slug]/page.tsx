
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  ArrowRight,
  Utensils,
} from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import FoodCard from "@/components/food/FoodCard";

import {
  getFood,
  getFoodBySlug,
} from "@/lib/foodApi";

interface FoodDetailsPageProps {
  params: Promise<{ slug: string }>;
}

const categoryLabels = {
  odia: "Odia Cuisine",
  "street-food": "Street Food",
  restaurant: "Restaurants",
  sweets: "Sweets",
  snacks: "Snacks",
};

export async function generateMetadata({
  params,
}: FoodDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const response = await getFoodBySlug(slug);
    const food = response.data;

    const title = `${food.name} – Food Experiences in Bhubaneswar`;

    const description =
      food.description ||
      `Discover ${food.name}, a food experience in Bhubaneswar, Odisha, with ExploreBBSR.`;

    return {
      title,
      description,
      openGraph: {
        title: `${food.name} | ExploreBBSR`,
        description,
        type: "article",
        images: food.image ? [food.image] : [],
      },
    };
  } catch {
    return {
      title: "Food Experience Not Found",
      description:
        "The requested food experience could not be found on ExploreBBSR.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }
}

async function FoodDetailsContent({
  params,
}: FoodDetailsPageProps) {
  const { slug } = await params;

  let food;

  try {
    const response = await getFoodBySlug(slug);
    food = response.data;
  } catch {
    notFound();
  }

  const allFoodResponse = await getFood();

  const relatedFood = allFoodResponse.data
    .filter(
      (item) =>
        item.category === food.category &&
        item.slug !== food.slug
    )
    .slice(0, 3);

  return (
    <main>
      {/* Food Hero */}
      <section className="bg-secondary py-10">
        <Container size="xl">
          <Link
            href="/food"
            className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Back to Food
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-2xl bg-gray-200 sm:h-96">
              {food.image ? (
                <Image
                  src={food.image}
                  alt={`Illustrative image for ${food.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <Utensils size={48} className="text-muted" />
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="primary">
                  {categoryLabels[food.category]}
                </Badge>

                {food.featured && (
                  <Badge variant="warning">
                    Featured
                  </Badge>
                )}
              </div>

              <h1 className="mt-5 text-3xl font-extrabold text-heading sm:text-4xl lg:text-5xl">
                {food.name}
              </h1>

              <div className="mt-5 flex items-center gap-2 text-sm text-muted">
                <MapPin
                  size={18}
                  className="text-primary"
                  aria-hidden="true"
                />
                {food.location}
              </div>

              <p className="mt-6 text-base leading-8 text-body">
                {food.description}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Food Information */}
      <section className="section-padding bg-white">
        <Container size="xl">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-heading">
              About {food.name}
            </h2>

            <p className="mt-4 leading-8 text-body">
              {food.description}
            </p>

            <h3 className="mt-10 text-xl font-bold text-heading">
              What to Explore
            </h3>

            <ul className="mt-5 space-y-3">
              {food.highlights.map((highlight, index) => (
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

            <div className="mt-10 rounded-2xl bg-secondary p-6">
              <h3 className="text-lg font-bold text-heading">
                Location Information
              </h3>

              <div className="mt-4 flex items-center gap-3 text-sm text-body">
                <MapPin
                  size={20}
                  className="text-primary"
                  aria-hidden="true"
                />
                {food.location}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Food */}
      {relatedFood.length > 0 && (
        <section className="section-padding bg-secondary">
          <Container size="xl">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold text-heading">
                  You May Also Like
                </h2>

                <p className="mt-3 text-body">
                  Discover more items from the same food category.
                </p>
              </div>

              <Link
                href="/food"
                className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Explore All Food
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {relatedFood.map((item) => (
                <FoodCard key={item._id} food={item} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}

function FoodDetailsLoading() {
  return (
    <section className="section-padding">
      <Container size="xl">
        <p className="text-center text-muted">
          Loading food details...
        </p>
      </Container>
    </section>
  );
}

export default function FoodDetailsPage({
  params,
}: FoodDetailsPageProps) {
  return (
    <Suspense fallback={<FoodDetailsLoading />}>
      <FoodDetailsContent params={params} />
    </Suspense>
  );
}
