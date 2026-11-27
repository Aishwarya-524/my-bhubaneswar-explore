
import {
  ArrowRight,
  Compass,
  MapPin,
} from "lucide-react";

import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-24">

      {/* Decorative background elements */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-black/10" />

      <Container size="xl">
        <div className="relative z-10 mx-auto max-w-3xl text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white">
            <Compass size={34} />
          </div>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white">
            <MapPin size={16} />
            <span>Your Bhubaneswar Journey Starts Here</span>
          </div>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Explore the Temple City?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-orange-50 sm:text-lg">
            Discover beautiful places, experience local food,
            explore cultural traditions and find something
            new around every corner of Bhubaneswar.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <ButtonLink
              href="/places"
              size="lg"
              className="w-full bg-black text-primary hover:bg-white sm:w-auto"
            >
              Start Exploring
              <ArrowRight size={18} />
            </ButtonLink>

            <ButtonLink
              href="/map"
              size="lg"
              variant="outline"
              className="w-full border-white text-white hover:border-white hover:bg-white/10 sm:w-auto"
            >
              <MapPin size={18} />
              View City Map
            </ButtonLink>
          </div>

        </div>
      </Container>
    </section>
  );
}
