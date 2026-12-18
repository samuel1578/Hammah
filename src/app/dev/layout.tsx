import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { noindexMetadata } from "@/lib/seo/site";

export const metadata: Metadata = noindexMetadata("Media");

// Internal tools under /dev are hidden in production unless explicitly
// enabled with ENABLE_DEV_ROUTES=true.
export default function DevLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_DEV_ROUTES !== "true") {
    notFound();
  }
  return <>{children}</>;
}
