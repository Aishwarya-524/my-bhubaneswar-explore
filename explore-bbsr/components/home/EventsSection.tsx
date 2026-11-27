
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const events = [
  {
    name: "Rath Yatra",
    category: "Festival",
    description:
      "Experience one of Odisha's most significant religious festivals and its vibrant cultural traditions.",
    location: "Bhubaneswar and Odisha",
    image:
      "https://images.unsplash.com/photo-1604608672516-4a2d1c1f5e8b?q=85&w=900&auto=format&fit=crop",
  },
  {
    name: "Odissi Dance",
    category: "Cultural Event",
    description:
      "Explore the grace, expressions and classical traditions of Odisha's celebrated dance form.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?q=85&w=900&auto=format&fit=crop",
  },
  {
    name: "Odia Cultural Celebrations",
    category: "Culture",
    description:
      "Discover local celebrations, traditional art, music and the cultural spirit of Odisha.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=85&w=900&auto=format&fit=crop",
  },
];

export default function EventsSection() {
  return (
    <section className="bg-secondary py-16 sm:py-20">
      <Container size="xl">
        <SectionHeading
          title="Experience Events & Festivals"
          subtitle="Discover the traditions, celebrations and cultural experiences of Odisha."
          linkText="Explore all events"
          linkHref="/events"
        />

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card
              key={event.name}
              padding="none"
              hover
              className="group overflow-hidden"
            >
              <Link href="/events" className="block">
                <div className="relative h-56 overflow-hidden bg-gray-200">
                  <div
                    className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${event.image}')`,
                    }}
                    role="img"
                    aria-label={`Illustrative event image for ${event.name}`}
                  />

                  <div className="absolute left-4 top-4">
                    <Badge variant="primary">
                      {event.category}
                    </Badge>
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-3 flex items-center gap-2 text-sm text-muted">
                    <MapPin
                      size={15}
                      className="shrink-0 text-primary"
                    />
                    <span>{event.location}</span>
                  </div>

                  <h3 className="text-xl font-bold text-heading transition-colors group-hover:text-primary">
                    {event.name}
                  </h3>

                  <p className="mt-3 min-h-16 text-sm leading-7 text-body">
                    {event.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                    <CalendarDays size={17} />
                    <span>Discover event</span>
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
