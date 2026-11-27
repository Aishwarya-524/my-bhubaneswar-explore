
import { ArrowLeft, SearchX } from "lucide-react";

import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";

export default function FoodNotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-secondary px-4 py-16">
      <Container size="md">
        <div className="mx-auto max-w-lg text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-orange-100 text-primary">
            <SearchX size={40} />
          </div>

          <p className="mt-8 text-sm font-bold uppercase tracking-widest text-primary">
            404 - Food Not Found
          </p>

          <h1 className="mt-4 text-3xl font-extrabold text-heading sm:text-4xl">
            Oops! This food page doesn't exist.
          </h1>

          <p className="mt-5 leading-8 text-body">
            The food item you are looking for may have been
            removed or the link may be incorrect.
            Explore our food collection to discover something delicious.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/food" size="lg">
              <ArrowLeft size={18} />
              Explore Food
            </ButtonLink>

            <ButtonLink href="/" variant="outline" size="lg">
              Back to Home
            </ButtonLink>
          </div>
        </div>
      </Container>
    </main>
  );
}
