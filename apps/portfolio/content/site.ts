/**
 * Site-wide configuration for the personal portfolio. Everything that appears
 * in more than one place (navigation, footer, structured data, contact
 * blocks) is defined here so it can be changed from a single file.
 */

export const site = {
    name: "Qamar Zia",
    role: "Fullstack Product Engineer — Applied AI",
    url: "https://qamar.kinetous.com",
    // TODO: confirm before launch — every canonical/OG/JSON-LD URL derives
    // from the same constant in lib/seo-config.ts.
    description:
        "I engineer end-to-end software products, combining modern web technologies, backend architecture, integrations and applied AI to turn complex ideas into reliable software.",
    tagline: "I build AI-powered products and the systems behind them.",
    location: "Lahore, Pakistan",
    email: "qamar@kinetous.com",
    company: {
        name: "Kinetous",
        url: "https://kinetous.com",
        blog: "https://blog.kinetous.com",
    },
    social: {
        linkedin: "https://www.linkedin.com/in/qamar-zia-32389537b/",
        linkedinCompany: "https://www.linkedin.com/company/Kinetous/",
        github: "https://github.com/qamarzia",
    },
    ogImage: "/og image.png",
    locale: "en_US",
} as const;

export type NavItem = {
    label: string;
    href: string;
};

export const nav: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Resume", href: "/resume" },
    { label: "Contact", href: "/contact" },
];

export const footerGroups: { title: string; items: NavItem[] }[] = [
    {
        title: "Site",
        items: [
            { label: "Home", href: "/" },
            { label: "Projects", href: "/projects" },
            { label: "About", href: "/about" },
            { label: "Resume", href: "/resume" },
        ],
    },
    {
        title: "Writing",
        items: [
            { label: "Blog", href: "/blog" },
            {
                label: "Kinetous blog",
                href: "https://blog.kinetous.com",
                // keep type-compatible
            } as NavItem,
        ],
    },
    {
        title: "Contact",
        items: [
            { label: "Get in touch", href: "/contact" },
            { label: "LinkedIn", href: site.social.linkedin },
            { label: "GitHub", href: site.social.github },
        ],
    },
];
