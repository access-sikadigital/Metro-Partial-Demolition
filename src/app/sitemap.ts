import type { MetadataRoute } from "next";

const SITE_URL = "https://metropartialdemolition.com.au";

/** Landing pages only — thank-you pages are noindex and stay out. */
const ROUTES = [
  "",
  "/partial-demolition",
  "/strip-out",
  "/kitchen-demolition",
  "/bathroom-demolition",
  "/tile-removal",
  "/garage-shed-driveway-removal",
  "/rubbish-removal",
  "/house-demolition",
  "/contact",
  "/projects",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
