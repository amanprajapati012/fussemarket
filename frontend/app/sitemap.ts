import type { MetadataRoute } from "next";

import { industries } from "@/app/src/data/industries";
import { blogs, caseStudies, pressReleases, webStories } from "@/app/src/data/resources";
import { site } from "@/app/src/data/site";

const staticRoutes = [
  "/", "/about", "/services", "/industries", "/portfolio", "/careers", "/contact",
  "/company", "/company/team/leadership", "/company/life-at-fusse-market", "/company/brand-desk",
  "/resources", "/blog", "/case-study", "/press-release", "/web-stories",
  "/privacy-policy", "/terms", "/cancellation-and-refund-policy",
  "/services/software-product-development", "/services/it-infrastructure-cloud",
  "/services/testing-qa", "/services/strategy-managed-support",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const dynamicRoutes = [
    ...industries.map((item) => item.href),
    ...blogs.map((item) => `/blog/${item.slug}`),
    ...caseStudies.map((item) => `/case-study/${item.slug}`),
    ...pressReleases.map((item) => `/press-release/${item.slug}`),
    ...webStories.map((item) => `/web-stories/${item.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified: new Date(),
  }));
}
