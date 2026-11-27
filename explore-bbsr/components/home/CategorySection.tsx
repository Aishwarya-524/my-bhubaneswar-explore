
import Link from "next/link";
import {
  Landmark,
  Building2,
  Utensils,
  Coffee,
  ShoppingBag,
  Trees,
  ArrowUpRight,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

const categories = [
  {
    title: "Temples",
    description: "Explore ancient temples",
    href: "/places?category=temples",
    icon: Landmark,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Heritage",
    description: "Discover historic places",
    href: "/places?category=heritage",
    icon: Building2,
    color: "bg-amber-100 text-amber-700",
  },
  {
    title: "Restaurants",
    description: "Taste local flavours",
    href: "/food?category=restaurants",
    icon: Utensils,
    color: "bg-rose-100 text-rose-600",
  },
  {
    title: "Cafés",
    description: "Find your coffee spot",
    href: "/food?category=cafes",
    icon: Coffee,
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    title: "Shopping",
    description: "Explore local markets",
    href: "/places?category=shopping",
    icon: ShoppingBag,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Nature",
    description: "Enjoy peaceful escapes",
    href: "/places?category=nature",
    icon: Trees,
    color: "bg-green-100 text-green-700",
  },
];

export default function CategorySection() {
  return (
    <section className="bg-secondary py-16 sm:py-20">
      <Container>
        <SectionHeading
          title="Explore Bhubaneswar"
          subtitle="Find something interesting around every corner of the Temple City."
        />

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.title}
                href={category.href}
                className="group"
              >
                <Card
                  hover
                  className="flex h-full flex-col items-center text-center"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${category.color}`}
                  >
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-4 font-semibold text-heading">
                    {category.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-body">
                    {category.description}
                  </p>

                  <ArrowUpRight
                    size={17}
                    className="mt-3 text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </Card>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
