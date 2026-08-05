import type { MetadataRoute } from "next";
import { projects, SITE_URL } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/en`,
      lastModified: new Date(),
      alternates: { languages: { en: `${SITE_URL}/en`, ko: `${SITE_URL}/ko` } },
    },
    {
      url: `${SITE_URL}/ko`,
      lastModified: new Date(),
      alternates: { languages: { en: `${SITE_URL}/en`, ko: `${SITE_URL}/ko` } },
    },
  ];

  for (const project of projects) {
    entries.push(
      {
        url: `${SITE_URL}/en/projects/${project.slug}`,
        lastModified: new Date(),
        alternates: {
          languages: {
            en: `${SITE_URL}/en/projects/${project.slug}`,
            ko: `${SITE_URL}/ko/projects/${project.slug}`,
          },
        },
      },
      {
        url: `${SITE_URL}/ko/projects/${project.slug}`,
        lastModified: new Date(),
        alternates: {
          languages: {
            en: `${SITE_URL}/en/projects/${project.slug}`,
            ko: `${SITE_URL}/ko/projects/${project.slug}`,
          },
        },
      },
    );
  }

  return entries;
}
