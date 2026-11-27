
import Link from "next/link";
import {
  ArrowRight,
  Coffee,
  MapPin,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const featuredCafes = [
  {
    name: "Cozy Coffee Spaces",
    category: "Coffee",
    location: "Bhubaneswar",
    description:
      "Discover comfortable spaces to enjoy coffee, conversations and a relaxing break.",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=85&w=900&auto=format&fit=crop",
  },
  {
    name: "Modern Café Culture",
    category: "Modern Café",
    location: "Bhubaneswar",
    description:
      "Explore contemporary café interiors, refreshing drinks and casual dining experiences.",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=85&w=900&auto=format&fit=crop",
  },
  {
    name: "Dessert & Bakery Corners",
    category: "Desserts",
    location: "Bhubaneswar",
    description:
      "Find inviting places for sweet treats, bakery favourites and afternoon snacks.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=85&w=900&auto=format&fit=crop",
  },
];

export default function FeaturedCafes() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container size="xl">
        <SectionHeading
          title="Find Your Favourite Café"
          subtitle="Discover coffee spots, modern cafés and cosy places to spend time in Bhubaneswar."
          linkText="Explore all cafés"
          linkHref="/food?category=cafes"
        />

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCafes.map((cafe) => (
            <Card
              key={cafe.name}
              padding="none"
              hover
              className="group overflow-hidden"
            >
              <Link
                href="/food?category=cafes"
                className="block"
              >
                <div className="relative h-56 overflow-hidden bg-gray-200">
                  <div
                    className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${cafe.image}')`,
                    }}
                    role="img"
                    aria-label={`Illustrative café image for ${cafe.name}`}
                  />

                  <div className="absolute left-4 top-4">
                    <Badge variant="primary">
                      {cafe.category}
                    </Badge>
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-3 flex items-center gap-2 text-sm text-muted">
                    <MapPin
                      size={15}
                      className="shrink-0 text-primary"
                    />
                    <span>{cafe.location}</span>
                  </div>

                  <h3 className="text-xl font-bold text-heading transition-colors group-hover:text-primary">
                    {cafe.name}
                  </h3>

                  <p className="mt-3 min-h-16 text-sm leading-7 text-body">
                    {cafe.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                    <Coffee size={17} />
                    <span>Explore café</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
