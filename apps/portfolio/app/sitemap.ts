import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { SITE_URL } from "@/lib/seo-config";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes: MetadataRoute.Sitemap = [
        { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
        { url: `${SITE_URL}/projects`, changeFrequency: "monthly", priority: 0.9 },
        { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.7 },
        { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.8 },
        { url: `${SITE_URL}/resume`, changeFrequency: "yearly", priority: 0.5 },
        { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.6 },
    ];

    const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
        url: `${SITE_URL}/projects/${project.slug}`,
        changeFrequency: "yearly",
        priority: 0.7,
    }));

    return [...staticRoutes, ...projectRoutes];
}
