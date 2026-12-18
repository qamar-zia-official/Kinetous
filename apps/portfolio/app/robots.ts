import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo-config";

const ALLOWED_PATHS = [
    "/",
    "/blog/",
    "/projects",
    "/projects/*",
    "/about",
    "/resume",
    "/contact",
];

const DISALLOWED_PATHS = [
    "/api/",
    "/_next/",
    "/static/",
    "/tmp/",
    "/publish/",
    "/wait",
    "/*?*", // Prevents crawling non-canonical tracking URLs
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: ALLOWED_PATHS,
                disallow: DISALLOWED_PATHS,
            },
            {
                // ChatGPT scraper: allow reading the site, keep system folders private
                userAgent: "GPTBot",
                allow: ALLOWED_PATHS,
                disallow: ["/api/", "/_next/"],
            },
            {
                // Claude / Anthropic crawler
                userAgent: "ClaudeBot",
                allow: ALLOWED_PATHS,
                disallow: ["/api/", "/_next/"],
            },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
