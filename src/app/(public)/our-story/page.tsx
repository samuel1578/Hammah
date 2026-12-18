import type { Metadata } from "next";
import { publicPageMetadata } from "@/lib/seo/site";
import { getEditorialImagePool } from "@/lib/catalogue";
import { OurStoryPage as OurStoryPageContent } from "./our-story-client";

// ISR: the craft section rotates Media Library images; Admin uploads revalidate immediately.
export const revalidate = 60;

export const metadata: Metadata = publicPageMetadata({
  title: "Our Story",
  description:
    "The story behind SL by HAMMAH — a contemporary African fashion brand shaped by a considered design philosophy, expressive African print and attention to craft.",
  path: "/our-story",
});

export default async function OurStoryPage() {
  const imagePool = await getEditorialImagePool();
  return <OurStoryPageContent imagePool={imagePool} />;
}
