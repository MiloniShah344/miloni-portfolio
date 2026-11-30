import type { MetadataRoute } from "next";
import { profile } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return profile.siteUrl ? [{ url: profile.siteUrl, lastModified: new Date() }] : [];
}
