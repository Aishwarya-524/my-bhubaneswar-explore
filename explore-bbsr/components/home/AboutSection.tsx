
import {
  ArrowRight,
  Building2,
  Landmark,
  Trees,
} from "lucide-react";

import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";

const highlights = [
  {
    icon: Landmark,
    title: "Ancient Heritage",
    description:
      "Discover historic temples, monuments and remarkable examples of Kalinga architecture.",
  },
  {
    icon: Building2,
    title: "Modern City",
    description:
      "Experience a growing city with educational institutions, technology and urban development.",
  },
  {
    icon: Trees,
    title: "Nature & Culture",
    description:
      "Explore peaceful green spaces, cultural traditions and the unique character of Odisha.",
  },
];

export default function AboutSection() {
  return (
    <section className="bg-secondary py-16 sm:py-24">
      <Container size="xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left side: Image */}
          <div className="relative">
            <div
              className="min-h-[350px] rounded-3xl bg-cover bg-center shadow-xl sm:min-h-[480px]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=85&w=1100&auto=format&fit=crop')",
              }}
              role="img"
              aria-label="Illustrative heritage architecture"
            />

            <div className="absolute -bottom-5 -right-3 rounded-2xl bg-white p-5 shadow-lg sm:-right-5 sm:p-7">
              <p className="text-2xl font-extrabold text-primary sm:text-3xl">
                Bhubaneswar
              </p>
              <p className="mt-1 text-sm text-muted">
                The Temple City of India
              </p>
            </div>
          </div>

          {/* Right side: Content */}
          <div>
            <span className="inline-flex rounded-full bg-primary-light px-4 py-2 text-sm font-semibold text-primary">
              About the City
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-heading sm:text-4xl lg:text-5xl">
              Where Ancient Heritage Meets Modern Life
            </h2>

            <p className="mt-6 text-base leading-8 text-body">
              Bhubaneswar, the capital of Odisha, is known for its
              remarkable temple architecture, rich cultural heritage
              and evolving urban identity. From historic landmarks
              to modern neighbourhoods, the city offers something
              special for every explorer.
            </p>

            <div className="mt-8 space-y-6">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h3 className="font-bold text-heading">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-body">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9">
              <ButtonLink href="/about" size="lg">
                Discover Our City
                <ArrowRight size={18} />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
