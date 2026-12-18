import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import PublicNotFound from "./(public)/not-found";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

// Unmatched URLs render here, outside the (public) group, so the storefront
// chrome is composed explicitly to match the public layout.
export default function RootNotFound() {
  return (
    <>
      <SiteHeader />
      <div className="h-16" aria-hidden="true" />
      <main id="main-content" className="flex-1">
        <PublicNotFound />
      </main>
      <SiteFooter />
    </>
  );
}
