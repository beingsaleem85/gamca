import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllMedicalCenters, getAllCitySlugs, isCenterNoIndex } from "@/lib/medical-centers";
import { blogPosts } from "@/data/blog-posts";

// Date the page content last changed. Update it when you edit those pages,
// so Google sees a real change date instead of the build time.
const PAGES_UPDATED = "2026-12-15";
const CENTERS_UPDATED = "2026-12-15";
const CENTER_PAGES_UPDATED = "2026-12-16";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticPaths = [
    "",
    "/book-medical-token",
    "/medical-centers",
    "/medical-process",
    "/required-documents",
    "/faqs",
    "/contact-us",
    "/medical-countries",
    "/about-us",
    "/blog",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const staticPages = staticPaths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: PAGES_UPDATED,
  }));

  const cityPages = getAllCitySlugs().map((cityObj) => ({
    url: `${baseUrl}/medical-centers/${cityObj.slug}`,
    lastModified: CENTERS_UPDATED,
  }));

  const seen = new Set<string>();
  const centerPages = getAllMedicalCenters()
    .filter((center) => {
      // Pages kept out of Google (no street address yet) stay out of the sitemap too.
      if (isCenterNoIndex(center)) return false;
      if (seen.has(center.slug)) return false;
      seen.add(center.slug);
      return true;
    })
    .map((center) => ({
      url: `${baseUrl}/medical-centers/${center.slug}`,
      lastModified: CENTER_PAGES_UPDATED,
    }));

  const postPages = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updated,
  }));

  return [...staticPages, ...cityPages, ...centerPages, ...postPages];
}
