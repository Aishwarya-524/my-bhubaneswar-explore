
import { ArrowLeft, Coffee, SearchX } from "lucide-react";

import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";

export default function CafeNotFound() {
  return (
    <section className="min-h-[70vh] bg-secondary py-20">
      <Container size="xl">
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-orange-100">
            <SearchX size={48} className="text-primary" />
          </div>

          <p className="mt-8 text-sm font-bold uppercase tracking-widest text-primary">
            404 - Cafe Not Found
          </p>

          <h1 className="mt-4 text-3xl font-extrabold text-heading sm:text-4xl">
            Oops! This cafe doesn't exist.
          </h1>

          <p className="mt-5 leading-8 text-body">
            We couldn't find the café experience you're looking for.
            It may have been moved or the link might be incorrect.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/cafes" size="lg">
              <Coffee size={18} className="mr-2" />
              Explore Cafes
            </ButtonLink>

            <ButtonLink href="/" variant="outline" size="lg">
              <ArrowLeft size={18} className="mr-2" />
              Back to Home
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
