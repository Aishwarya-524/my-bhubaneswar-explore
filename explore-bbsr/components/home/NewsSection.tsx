
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Newspaper,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const newsItems = [
  {
    title: "Discover the Heritage of Bhubaneswar",
    category: "Heritage",
    description:
      "Explore the architectural beauty, history and cultural significance of the Temple City.",
    date: "City Guide",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=85&w=900&auto=format&fit=crop",
  },
  {
    title: "Explore Odisha's Rich Cultural Traditions",
    category: "Culture",
    description:
      "Learn about Odisha's traditional art, dance, festivals and cultural identity.",
    date: "Culture Guide",
    image:
      "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?q=85&w=900&auto=format&fit=crop",
  },
  {
    title: "Discover Places Around Bhubaneswar",
    category: "Travel",
    description:
      "Find interesting destinations and experiences for your next city exploration.",
    date: "Travel Guide",
    image:
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=85&w=900&auto=format&fit=crop",
  },
];

export default function NewsSection() {
  return (
    <section className="bg-secondary py-16 sm:py-20">
      <Container size="xl">
        <SectionHeading
          title="Latest News & Stories"
          subtitle="Read stories about the city's heritage, culture and travel experiences."
          linkText="Explore all stories"
          linkHref="/news"
        />

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((news) => (
            <Card
              key={news.title}
              padding="none"
              hover
              className="group overflow-hidden"
            >
              <Link href="/news" className="block">
                <div className="relative h-56 overflow-hidden bg-gray-200">
                  <div
                    className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${news.image}')`,
                    }}
                    role="img"
                    aria-label={`Illustrative image for ${news.title}`}
                  />

                  <div className="absolute left-4 top-4">
                    <Badge variant="primary">
                      {news.category}
                    </Badge>
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-3 flex items-center gap-2 text-sm text-muted">
                    <CalendarDays
                      size={15}
                      className="text-primary"
                    />
                    <span>{news.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-heading transition-colors group-hover:text-primary">
                    {news.title}
                  </h3>

                  <p className="mt-3 min-h-16 text-sm leading-7 text-body">
                    {news.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                    <Newspaper size={17} />
                    <span>Read more</span>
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
