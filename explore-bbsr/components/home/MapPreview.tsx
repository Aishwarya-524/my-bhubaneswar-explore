
import {
  ArrowRight,
  Coffee,
  Landmark,
  MapPin,
  Utensils,
} from "lucide-react";

import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";

const mapLocations = [
  {
    name: "Temples",
    icon: Landmark,
    position: "left-[20%] top-[25%]",
  },
  {
    name: "Restaurants",
    icon: Utensils,
    position: "left-[58%] top-[42%]",
  },
  {
    name: "Cafés",
    icon: Coffee,
    position: "left-[38%] top-[68%]",
  },
];

export default function MapPreview() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container size="xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left side: Map illustration */}
          <div className="relative overflow-hidden rounded-3xl border border-border bg-[#EAF0E5] p-4 shadow-lg sm:p-6">
            <div className="relative h-[320px] overflow-hidden rounded-2xl bg-[#E3EBDD] sm:h-[420px]">
              {/* Decorative map grid */}
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(#9CAF98 1px, transparent 1px), linear-gradient(90deg, #9CAF98 1px, transparent 1px)",
                  backgroundSize: "45px 45px",
                }}
              />

              {/* Decorative roads */}
              <div className="absolute left-[-10%] top-[40%] h-5 w-[125%] rotate-[-18deg] rounded-full bg-white shadow-sm" />
              <div className="absolute left-[38%] top-[-10%] h-[125%] w-5 rotate-[24deg] rounded-full bg-white shadow-sm" />
              <div className="absolute left-[-5%] top-[75%] h-4 w-[115%] rotate-[12deg] rounded-full bg-white shadow-sm" />

              {/* Location pins */}
              {mapLocations.map((location) => {
                const Icon = location.icon;

                return (
                  <div
                    key={location.name}
                    className={`absolute z-10 ${location.position}`}
                  >
                    <div className="flex flex-col items-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-primary text-white shadow-lg">
                        <Icon size={19} />
                      </div>

                      <span className="mt-2 whitespace-nowrap rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-heading shadow-md">
                        {location.name}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Map label */}
              <div className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-4 py-3 shadow-md">
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-primary" />
                  <span className="text-sm font-bold text-heading">
                    Bhubaneswar
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  Illustrative map preview
                </p>
              </div>
            </div>
          </div>

          {/* Right side: Content */}
          <div>
            <span className="inline-flex rounded-full bg-primary-light px-4 py-2 text-sm font-semibold text-primary">
              Explore the City
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-heading sm:text-4xl lg:text-5xl">
              Find Your Next Destination on the Map
            </h2>

            <p className="mt-6 text-base leading-8 text-body">
              Discover temples, heritage attractions, restaurants
              and cafés across Bhubaneswar. Explore different
              categories and find interesting places to visit.
            </p>

            <div className="mt-8 space-y-4">
              {mapLocations.map((location) => {
                const Icon = location.icon;

                return (
                  <div
                    key={location.name}
                    className="flex items-center gap-3"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                      <Icon size={20} />
                    </div>

                    <span className="font-semibold text-heading">
                      Explore {location.name}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-9">
              <ButtonLink href="/map" size="lg">
                Explore Interactive Map
                <ArrowRight size={18} />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
