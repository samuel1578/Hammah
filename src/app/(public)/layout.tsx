import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/json-ld";
import { EditorialMediaProvider } from "@/components/media/editorial-media";
import { getEditorialImagePool } from "@/lib/catalogue";

// Editorial images come from the Media Library; re-read at most every 60s.
// Admin uploads/edits revalidate immediately (withStorefrontRevalidation).
export const revalidate = 60;

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const editorialPool = await getEditorialImagePool();

  return (
    <EditorialMediaProvider pool={editorialPool}>
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <SiteHeader />

      {/* Header is fixed h-16, so we need a spacer */}
      <div className="h-16" aria-hidden="true" />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </EditorialMediaProvider>
  );
}
