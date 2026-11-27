
import Link from "next/link";
import { MapPin, Search } from "lucide-react";

import Container from "@/components/ui/Container";

export default function PlaceNotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-secondary py-20">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 text-primary">
            <MapPin size={38} />
          </div>

          <p className="mt-8 text-sm font-bold uppercase tracking-widest text-primary">
            404 - Place Not Found
          </p>

          <h1 className="mt-4 text-3xl font-bold text-heading sm:text-4xl">
            Oops! We couldn't find this place.
          </h1>

          <p className="mt-4 leading-7 text-body">
            The destination you're looking for may not exist or may have
            been moved. Explore our collection to discover amazing places
            in Bhubaneswar.
          </p>

          <Link
            href="/places"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            <Search size={18} />
            Explore Places
          </Link>
        </div>
      </Container>
    </section>
  );
}
