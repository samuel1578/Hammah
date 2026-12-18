"use client";

import { createContext, useContext, useMemo } from "react";
import {
  mediaManifest,
  type MediaSlot,
} from "@/data/media-manifest";

/* ─────────────────────────────────────────────
   EDITORIAL MEDIA — Media Library resolution

   The media manifest still defines every editorial
   slot (route, section, aspect, intent), but its
   original Pixieset URLs are offline. Each slot is
   resolved against the Admin Media Library pool
   (R2 image URLs, fetched server-side in the public
   layout):

   1. Same photo — if the slot's Pixieset photo was
      uploaded to the Media Library, the uploaded copy
      keeps the Pixieset hash in its file name, so the
      exact original image is used.
   2. Stable substitute — otherwise a Media Library
      image chosen deterministically from the slot id
      (same image on every render, no hydration drift).

   Non-Pixieset sources (local /public files, video,
   reference imagery) are left untouched.
   ───────────────────────────────────────────── */

const PIXIESET_HASH = /images\.pixieset\.com\/\d+\/([0-9a-f]{32})-/;

const EditorialMediaContext = createContext<string[]>([]);

export function EditorialMediaProvider({
  pool,
  children,
}: {
  pool: string[];
  children: React.ReactNode;
}) {
  return (
    <EditorialMediaContext.Provider value={pool}>
      {children}
    </EditorialMediaContext.Provider>
  );
}

function stableIndex(key: string, size: number): number {
  let h = 0;
  for (let i = 0; i < key.length; i++) {
    h = (h * 31 + key.charCodeAt(i)) >>> 0;
  }
  return h % size;
}

/** Resolve one legacy URL against the pool; `key` picks the stable substitute. */
export function resolveUrl(src: string, key: string, pool: string[]): string {
  const hash = src.match(PIXIESET_HASH)?.[1];
  if (!hash) return src;

  const sameImage = pool.find((url) => url.includes(hash));
  if (sameImage) return sameImage;

  if (pool.length === 0) return src;
  return pool[stableIndex(key, pool.length)];
}

export function resolveSlot(slot: MediaSlot, pool: string[]): MediaSlot {
  const currentSrc = resolveUrl(slot.currentSrc, slot.id, pool);
  return currentSrc === slot.currentSrc ? slot : { ...slot, currentSrc };
}

/** Resolver for hardcoded legacy image URLs outside the manifest. */
export function useMediaLibraryUrl() {
  const pool = useContext(EditorialMediaContext);
  return useMemo(
    () => (src: string, key: string) => resolveUrl(src, key, pool),
    [pool],
  );
}

/** Manifest lookups, resolved against the Media Library. */
export function useEditorialMedia() {
  const pool = useContext(EditorialMediaContext);

  return useMemo(() => {
    const resolved = mediaManifest.map((slot) => resolveSlot(slot, pool));
    return {
      getMediaById: (id: string) => resolved.find((m) => m.id === id),
      getMediaBySection: (section: string) =>
        resolved.filter((m) => m.section === section),
      getMediaByRoute: (route: string) =>
        resolved.filter((m) => m.route === route),
    };
  }, [pool]);
}
