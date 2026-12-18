"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export default function PublicError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section className="pt-24 pb-16 md:pt-32 md:pb-24">
      <Container className="text-center">
        <h1 className="font-serif italic text-4xl tracking-tight text-foreground sm:text-5xl">
          Something went wrong
        </h1>
        <p className="mt-4 text-muted-foreground">
          This page could not be loaded. Please try again in a moment.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-12 items-center rounded-md bg-accent px-6 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex h-12 items-center rounded-md border border-border px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Back to home
          </Link>
        </div>
      </Container>
    </Section>
  );
}
