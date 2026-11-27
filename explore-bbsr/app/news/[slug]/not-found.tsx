
import Link from "next/link";
import { ArrowLeft, Newspaper } from "lucide-react";

import Container from "@/components/ui/Container";

export default function NewsNotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-secondary px-4 py-20">
      <Container size="md">
        <div className="rounded-2xl border border-border bg-white px-6 py-14 text-center shadow-sm sm:px-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-orange-100 text-primary">
            <Newspaper size={38} />
          </div>

          <p className="mt-8 text-sm font-bold uppercase tracking-widest text-primary">
            Article Not Found
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-heading sm:text-4xl">
            This Story Isn't Available
          </h1>

          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-body sm:text-base">
            The article you're looking for may not exist,
            may have been moved, or may not have been published yet.
          </p>

          <Link
            href="/news"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            <ArrowLeft size={18} />
            Back to News
          </Link>
        </div>
      </Container>
    </section>
  );
}
