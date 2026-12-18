/**
 * Single source of truth for every URL, brand string, and default used by the
 * personal portfolio's SEO layer (metadata, JSON-LD, sitemap, robots.txt).
 *
 * Import from here everywhere instead of retyping URLs — inconsistent casing
 * or divergent domains break canonical matching and JSON-LD @id stitching.
 */

// The personal portfolio — this Next.js app is deployed here.
// TODO: confirm the final subdomain before launch; every canonical, OG URL and
// JSON-LD @id in this app derives from this constant.
export const SITE_URL = "https://qamar.kinetous.com";

// The parent company site and blog (separate deployments, referenced via
// sameAs / parentOrganization links in JSON-LD, not URLs of this app).
export const COMPANY_URL = "https://kinetous.com";
export const COMPANY_NAME = "Kinetous";
export const BLOG_URL = "https://blog.kinetous.com";

export const SITE_NAME = "Qamar Zia";
export const PERSON_NAME = "Qamar Zia";
export const PERSON_ROLE = "Fullstack Product Engineer — Applied AI";

export const DEFAULT_TITLE = "Qamar Zia — Fullstack Product Engineer";
export const TITLE_TEMPLATE = "%s | Qamar Zia";

export const DEFAULT_DESCRIPTION =
    "I engineer end-to-end software products, combining modern web technologies, backend architecture, integrations and applied AI to turn complex ideas into reliable software.";

export const HOME_OG_TITLE = "Qamar Zia — Fullstack Product Engineer";
export const HOME_OG_DESCRIPTION = DEFAULT_DESCRIPTION;

// Square-ish mark used for schema.org Person/ProfilePage and app icons.
export const LOGO_PATH = "/logo black circle.svg";

// 1200x630 social preview card used as the default OG/Twitter image.
export const DEFAULT_OG_IMAGE_PATH = "/og image.png";

export const KEYWORDS = [
    "Qamar Zia",
    "fullstack product engineer",
    "applied AI engineer",
    "Next.js developer",
    "AI-powered products",
    "e-commerce automation engineer",
    "freelance developer Pakistan",
    "Lahore software engineer",
];

export const AUTHORS = [
    {
        name: PERSON_NAME,
        url: "https://www.linkedin.com/in/qamar-zia-32389537b/",
    },
];

export const SOCIAL_LINKS = {
    linkedin: "https://www.linkedin.com/in/qamar-zia-32389537b/",
    linkedinCompany: "https://www.linkedin.com/company/Kinetous/",
    github: "https://github.com/qamarzia",
    // Set the real resume URL before launch (public PDF link).
    resume: "/resume",
};

export const CONTACT_EMAIL = "qamar@kinetous.com";

export const GOOGLE_SITE_VERIFICATION =
    "google-site-verification-placeholder-code";

/** JSON-LD @id anchors, kept together so every schema block references the
 * exact same identifiers and Google can stitch the graph together. */
export const SCHEMA_IDS = {
    person: `${SITE_URL}/#person`,
    website: `${SITE_URL}/#website`,
    blog: `${SITE_URL}/#blog`,
    profile: `${SITE_URL}/#profile`,
};

export function absoluteUrl(path: string): string {
    return new URL(path, SITE_URL).toString();
}

/** Builds a right-sized Cloudinary delivery URL for use as an OG/Twitter
 * image (Cloudinary's CldImage React component only renders client-side,
 * so meta tags need a plain string URL instead). */
export function cloudinaryOgImageUrl(publicId: string): string | null {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    if (!cloudName || !publicId) return null;
    return `https://res.cloudinary.com/${cloudName}/image/upload/w_1200,h_630,c_fill,g_auto,f_jpg,q_auto/${publicId}`;
}
