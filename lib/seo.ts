import type { Metadata } from "next";
import { SITE } from "@/lib/content";

/** Production origin — used for canonical URLs, OG URLs, and the sitemap. */
export const SITE_URL = "https://alignarchitects.site";

export const DEFAULT_TITLE = `${SITE.name} — Digital Dentistry & Precision Design`;

export const DEFAULT_DESCRIPTION =
  "Clear aligner, implant, crown, and denture design from your digital scans — plus white-label manufacturing and plan QC. Built for dental professionals.";

/** 1200×630 social preview card (public/og-image.jpg). */
export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE.name} — digital dentistry & precision design for dentists, labs, and aligner brands`,
};

/**
 * Per-page metadata with matching Open Graph + Twitter tags. Next replaces
 * (doesn't merge) a parent's `openGraph`/`twitter` objects, so every page
 * needs the full set — this keeps them consistent.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} · ${SITE.name}` : DEFAULT_TITLE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
