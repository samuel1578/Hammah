import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import type { CatalogueProduct, CatalogueCollection, CatalogueCategory } from "./types";

// Row shapes returned by the catalogue selects below. Embedded relations may
// come back as an object or a one-element array depending on the FK shape.
type MaybeArray<T> = T | T[] | null;

interface MediaRow {
  sort_order: number;
  role: "primary" | "hover" | "gallery" | "detail";
  media_asset: MaybeArray<{ public_url: string }>;
}

interface VariantRow {
  size_label: string;
  size_value: string;
  available: boolean;
  sort_order: number;
}

interface ProductRow {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  pricing_mode: CatalogueProduct["pricingMode"];
  price_amount: number | null;
  currency: string | null;
  availability: CatalogueProduct["availability"];
  sort_order: number;
  video_url: string | null;
  size_guide_id: string | null;
  category: MaybeArray<{ slug: string; name: string }>;
  product_media: MediaRow[] | null;
  product_variants: VariantRow[] | null;
  video_asset: MaybeArray<{ public_url: string }>;
}

interface NamedRow {
  id: string;
  slug: string;
  name: string;
  sort_order: number;
}

function one<T>(value: MaybeArray<T> | undefined): T | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

export async function getPublishedProducts(): Promise<CatalogueProduct[]> {
  const supabase = createPublicClient();

  const { data: products, error } = await supabase
    .from("products")
    .select(`
      id, slug, name, description, pricing_mode, price_amount, currency, availability, sort_order, video_url, video_media_id, size_guide_id,
      category:categories ( slug, name ),
      product_media (
        sort_order, role,
        media_asset:media_assets ( public_url )
      ),
      product_variants ( size_label, size_value, available, sort_order ),
      video_asset:media_assets!products_video_media_id_fkey ( public_url )
    `)
    .eq("status", "published")
    .order("sort_order");

  if (error || !products) return [];

  return products.map((p) => mapProduct(p as unknown as ProductRow));
}

export const getPublishedProductBySlug = cache(async function getPublishedProductBySlug(
  slug: string,
): Promise<CatalogueProduct | null> {
  const supabase = createPublicClient();

  const { data: product, error } = await supabase
    .from("products")
    .select(`
      id, slug, name, description, pricing_mode, price_amount, currency, availability, sort_order, video_url, video_media_id, size_guide_id,
      category:categories ( slug, name ),
      product_media (
        sort_order, role,
        media_asset:media_assets ( public_url )
      ),
      product_variants ( size_label, size_value, available, sort_order ),
      video_asset:media_assets!products_video_media_id_fkey ( public_url )
    `)
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !product) return null;

  return mapProduct(product);
});

export async function getRelatedProducts(currentSlug: string, count = 4): Promise<CatalogueProduct[]> {
  const supabase = createPublicClient();

  const { data: products, error } = await supabase
    .from("products")
    .select(`
      id, slug, name, description, pricing_mode, price_amount, currency, availability, sort_order, video_url, video_media_id, size_guide_id,
      category:categories ( slug, name ),
      product_media (
        sort_order, role,
        media_asset:media_assets ( public_url )
      ),
      product_variants ( size_label, size_value, available, sort_order ),
      video_asset:media_assets!products_video_media_id_fkey ( public_url )
    `)
    .eq("status", "published")
    .neq("slug", currentSlug)
    .order("sort_order")
    .limit(count);

  if (error || !products) return [];

  return products.map((p) => mapProduct(p as unknown as ProductRow));
}

export async function getPublishedCollections(): Promise<CatalogueCollection[]> {
  const supabase = createPublicClient();

  const { data: collections, error } = await supabase
    .from("collections")
    .select("id, slug, name, description, sort_order")
    .eq("status", "published")
    .order("sort_order");

  if (error || !collections) return [];

  return (collections as unknown as (NamedRow & { description: string | null })[]).map((c) => ({
    id: c.id,
    slug: c.slug,
    name: c.name,
    description: c.description ?? undefined,
    sortOrder: c.sort_order,
  }));
}

export const getPublishedCollectionBySlug = cache(async function getPublishedCollectionBySlug(
  slug: string,
): Promise<CatalogueCollection | null> {
  const supabase = createPublicClient();

  const { data: collection, error } = await supabase
    .from("collections")
    .select("id, slug, name, description, sort_order")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !collection) return null;

  return {
    id: collection.id,
    slug: collection.slug,
    name: collection.name,
    description: collection.description ?? undefined,
    sortOrder: collection.sort_order,
  };
});

export async function getCollectionProducts(collectionSlug: string): Promise<CatalogueProduct[]> {
  const supabase = createPublicClient();

  const { data: cp, error: cpError } = await supabase
    .from("collection_products")
    .select(`
      sort_order,
      product:products!inner (
        id, slug, name, description, pricing_mode, price_amount, currency, availability, sort_order, status, video_url, video_media_id, size_guide_id,
        category:categories ( slug, name ),
        product_media (
          sort_order, role,
          media_asset:media_assets ( public_url )
        ),
        product_variants ( size_label, size_value, available, sort_order ),
        video_asset:media_assets!products_video_media_id_fkey ( public_url )
      ),
      collection:collections!inner ( slug )
    `)
    .eq("collection.slug", collectionSlug)
    .eq("product.status", "published")
    .order("sort_order");

  if (cpError || !cp) return [];

  return cp
    .map((row) => one(row.product as unknown as MaybeArray<ProductRow>))
    .filter((product): product is ProductRow => product !== null)
    .map(mapProduct);
}

export async function getPublishedCategories(): Promise<CatalogueCategory[]> {
  const supabase = createPublicClient();

  const { data: categories, error } = await supabase
    .from("categories")
    .select("id, slug, name, short_description, sort_order")
    .eq("status", "published")
    .order("sort_order");

  if (error || !categories) return [];

  return (categories as unknown as (NamedRow & { short_description: string | null })[]).map((c) => ({
    id: c.id,
    slug: c.slug,
    name: c.name,
    shortDescription: c.short_description ?? undefined,
    sortOrder: c.sort_order,
  }));
}

export async function getProductsByCategorySlug(categorySlug: string): Promise<CatalogueProduct[]> {
  const supabase = createPublicClient();

  const { data: products, error } = await supabase
    .from("products")
    .select(`
      id, slug, name, description, pricing_mode, price_amount, currency, availability, sort_order, video_url, video_media_id, size_guide_id,
      category:categories!inner ( slug, name ),
      product_media (
        sort_order, role,
        media_asset:media_assets ( public_url )
      ),
      product_variants ( size_label, size_value, available, sort_order ),
      video_asset:media_assets!products_video_media_id_fkey ( public_url )
    `)
    .eq("status", "published")
    .eq("category.slug", categorySlug)
    .order("sort_order");

  if (error || !products) return [];

  return products.map((p) => mapProduct(p as unknown as ProductRow));
}

export async function getHomepageFeaturedProducts(): Promise<CatalogueProduct[]> {
  const supabase = createPublicClient();

  const { data: hfp, error } = await supabase
    .from("homepage_featured_products")
    .select(`
      sort_order,
      product:products!inner (
        id, slug, name, description, pricing_mode, price_amount, currency, availability, sort_order, status, video_url, video_media_id, size_guide_id,
        category:categories ( slug, name ),
        product_media (
          sort_order, role,
          media_asset:media_assets ( public_url )
        ),
        product_variants ( size_label, size_value, available, sort_order ),
        video_asset:media_assets!products_video_media_id_fkey ( public_url )
      )
    `)
    .eq("is_active", true)
    .eq("product.status", "published")
    .order("sort_order");

  if (error || !hfp) return [];

  return hfp
    .map((row) => one(row.product as unknown as MaybeArray<ProductRow>))
    .filter((product): product is ProductRow => product !== null)
    .map(mapProduct);
}

function mapProduct(row: ProductRow): CatalogueProduct {
  const mediaRows = row.product_media ?? [];
  const variants = row.product_variants ?? [];

  const primary = one(mediaRows.find((m) => m.role === "primary")?.media_asset)?.public_url ?? "";
  const hover = one(mediaRows.find((m) => m.role === "hover")?.media_asset)?.public_url;
  const gallery = mediaRows
    .filter((m) => m.role === "gallery")
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((m) => one(m.media_asset)?.public_url ?? "");
  const details = mediaRows
    .filter((m) => m.role === "detail")
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((m) => one(m.media_asset)?.public_url ?? "");

  const category = one(row.category);

  // Prefer the joined video_asset URL; fall back to legacy video_url column
  const videoAsset = one(row.video_asset);
  const videoUrl = videoAsset?.public_url ?? row.video_url ?? null;

  return {
    dbId: row.id,
    id: row.slug,
    slug: row.slug,
    name: row.name,
    description: row.description ?? "",
    category: { slug: category?.slug ?? "", name: category?.name ?? "" },
    pricingMode: row.pricing_mode,
    priceAmount: row.price_amount ?? null,
    currency: row.currency ?? "GHS",
    availability: row.availability,
    sortOrder: row.sort_order,
    videoUrl,
    sizeGuideId: row.size_guide_id ?? null,
    media: {
      primary,
      hover: hover ?? undefined,
      gallery,
      details,
      thumbnail: primary,
    },
    variants: variants.map((v) => ({
      label: v.size_label,
      value: v.size_value,
      available: v.available,
    })),
  };
}

export interface SitemapEntry {
  slug: string;
  updatedAt: string;
}

export async function getPublishedProductSitemapEntries(): Promise<SitemapEntry[]> {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("products")
    .select("slug, updated_at")
    .eq("status", "published")
    .order("sort_order");

  if (error || !data) return [];

  return (data as { slug: string; updated_at: string }[])
    .filter((row) => row.slug && row.updated_at)
    .map((row) => ({ slug: row.slug, updatedAt: row.updated_at }));
}

export async function getPublishedCollectionSitemapEntries(): Promise<SitemapEntry[]> {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("collections")
    .select("slug, updated_at")
    .eq("status", "published")
    .order("sort_order");

  if (error || !data) return [];

  return (data as { slug: string; updated_at: string }[])
    .filter((row) => row.slug && row.updated_at)
    .map((row) => ({ slug: row.slug, updatedAt: row.updated_at }));
}

/**
 * Image pool for the rotating editorial sections ("In the Details" on the
 * homepage, the craft section on Our Story). Draws from the Admin Media
 * Library: every image asset served from our own storage. Legacy Pixieset
 * URLs are excluded because that gallery is no longer reachable.
 */
export async function getEditorialImagePool(): Promise<string[]> {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("media_assets")
    .select("public_url")
    .eq("media_type", "image")
    .not("public_url", "ilike", "%pixieset%")
    .order("created_at", { ascending: true });

  if (error || !data) return [];

  return data
    .map((row) => row.public_url as string)
    .filter((url) => typeof url === "string" && url.length > 0);
}
