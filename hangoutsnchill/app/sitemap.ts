import type { MetadataRoute } from "next";

const siteUrl = "https://hangoutsnchill.online";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPages = [
    "",
    "/about",
    "/contact",
    "/academy",
    "/community",
    "/creators",
    "/earn",
    "/events",
    "/gift-cards",
    "/invest",
    "/iphone18",
    "/marketplace",
    "/privacy",
    "/services/e-affidavit",
    "/terms",
  ];

  return publicPages.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
