
import Link from "next/link";
import { ArrowLeft, Bus } from "lucide-react";

import Container from "@/components/ui/Container";

export default function TransportNotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-secondary py-20">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 text-primary">
            <Bus size={38} />
          </div>

          <p className="mt-8 text-sm font-bold uppercase tracking-widest text-primary">
            404 — Transport Not Found
          </p>

          <h1 className="mt-4 text-3xl font-extrabold text-heading md:text-4xl">
            This Transport Option Doesn't Exist
          </h1>

          <p className="mt-5 leading-8 text-body">
            Sorry, we couldn't find the transport information
            you're looking for. Explore our transport directory
            to discover available travel options in Bhubaneswar.
          </p>

          <Link
            href="/transport"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-dark"
          >
            <ArrowLeft size={18} />
            Explore Transport
          </Link>
        </div>
      </Container>
    </section>
  );
}
