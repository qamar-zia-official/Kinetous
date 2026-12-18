/**
 * Project case files for the portfolio.
 *
 * These are the author's own product and systems work — personal builds,
 * internal platforms, and applied-AI systems shipped under Kinetous. Each
 * entry is intentionally honest about scope: no client claims, no invented
 * metrics. The detail pages render straight from this file.
 */

export type ProjectLink = {
    label: string;
    href: string;
};

export type ProjectFeature = {
    title: string;
    description: string;
};

export type Project = {
    slug: string;
    title: string;
    summary: string;
    year: string;
    role: string;
    status: "live" | "in progress" | "archived";
    featured: boolean;
    stack: string[];
    highlights: string[];
    features: ProjectFeature[];
    architecture: string[];
    links: ProjectLink[];
};

export const projects: Project[] = [
    {
        slug: "kinetous-platform",
        title: "Kinetous platform",
        summary:
            "The end-to-end e-commerce operations platform behind Kinetous — store builds, fulfillment automation pipelines, and AI-assisted internal tooling, engineered as one system.",
        year: "2024 — ongoing",
        role: "Founder & engineer",
        status: "live",
        featured: true,
        stack: [
            "Next.js",
            "TypeScript",
            "PostgreSQL",
            "Drizzle",
            "Turborepo",
            "AI SDKs",
        ],
        highlights: [
            "Monorepo architecture: shared auth, database schema and UI packages across multiple deployments.",
            "Automation pipelines that connect storefronts, order flows and internal tools without manual handoffs.",
            "Applied-AI layer: chat assistants, content tooling and embedding-backed search built on production APIs.",
        ],
        features: [
            {
                title: "Storefront engineering",
                description:
                    "Custom Next.js storefronts with headless integrations, CMS-driven content and SEO baked into the render pipeline.",
            },
            {
                title: "Fulfillment automation",
                description:
                    "Order, inventory and returns flows wired between commerce platforms and internal systems, with idempotent webhooks and audit trails.",
            },
            {
                title: "Internal AI tooling",
                description:
                    "Assistant and retrieval tooling that turns operational data into answers for the team instead of dashboards nobody opens.",
            },
        ],
        architecture: [
            "Turborepo monorepo: apps/web (company site), apps/blog (publishing), shared @repo/* packages for auth, database and UI.",
            "One Postgres cluster with isolated databases per product domain; Drizzle ORM owns schema and migrations.",
            "better-auth for identities, with role-aware server actions guarding every write.",
        ],
        links: [{ label: "kinetous.com", href: "https://kinetous.com" }],
    },
    {
        slug: "publishing-system",
        title: "Shared publishing system",
        summary:
            "One Tiptap-based publishing app that serves two different blogs — the Kinetous company blog and the personal portfolio blog — each with its own database, auth model and rendering.",
        year: "2025 — ongoing",
        role: "Design & engineering",
        status: "live",
        featured: true,
        stack: [
            "Next.js",
            "Tiptap",
            "Drizzle",
            "PostgreSQL",
            "Server actions",
            "Cloudinary",
        ],
        highlights: [
            "Single editor codebase abstracted into a shared package; the two blogs differ only in their bound server actions.",
            "Schema generated from one factory — identical columns, with an author relation only where users exist.",
            "Destination toggle: a proposed article can be stored to either database from the same editor.",
        ],
        features: [
            {
                title: "One editor, two databases",
                description:
                    "The publish editor lives in @repo/blog-editor; a nested route (/publish/[target]/[slug]) loads the module that owns the target database.",
            },
            {
                title: "Ownership where it matters",
                description:
                    "The company blog is user-backed: server-side auth guards force authorship and ownership checks. The portfolio blog has no users at all.",
            },
            {
                title: "Rendering shared end-to-end",
                description:
                    "Static rendering of Tiptap documents, code highlighting, callouts, reading time and pagination all come from shared packages.",
            },
        ],
        architecture: [
            "@repo/blog-core: DB-agnostic table factory, zod schemas, query and write layers parameterised by the host database.",
            "@repo/blog-editor: toolbar, command palette, bubble menu, meta forms — the full editing surface.",
            "Two drizzle schemas built from the same factory; migration-neutral refactors verified with drizzle-kit.",
        ],
        links: [],
    },
    {
        slug: "audit-tool",
        title: "Store audit tool",
        summary:
            "An automated audit service that crawls an e-commerce storefront and reports on performance, SEO structure and conversion-risk signals — deployed at audit.kinetous.com.",
        year: "2025",
        role: "Solo build",
        status: "live",
        featured: true,
        stack: ["Next.js", "TypeScript", "PageSpeed API", "Playwright"],
        highlights: [
            "Turns a URL into a structured report in minutes, instead of a day of manual checklist work.",
            "Combines lab data (PageSpeed Insights) with crawl-level SEO and UX checks.",
            "Report layout designed to be sent straight to a prospect, not just read by engineers.",
        ],
        features: [
            {
                title: "Crawl + lab data",
                description:
                    "Pulls Core Web Vitals and Lighthouse categories, then layers crawl findings: meta structure, heading depth, image hygiene, link health.",
            },
            {
                title: "Prioritised findings",
                description:
                    "Each issue is scored by revenue impact and fix effort so the report reads as an action plan.",
            },
            {
                title: "Lead-gen surface",
                description:
                    "The report ends in a booking link — the tool doubles as the first step of the Kinetous sales flow.",
            },
        ],
        architecture: [
            "Queue-based crawl workers with rate limiting and per-host politeness.",
            "Report data stored as JSON documents; the UI is a pure render of the document.",
        ],
        links: [{ label: "audit.kinetous.com", href: "https://audit.kinetous.com" }],
    },
    {
        slug: "ai-assistants",
        title: "AI assistants & chat systems",
        summary:
            "A family of streaming chat assistants — site widgets, internal copilots and content tools — built on one shared streaming stack with per-deployment prompts and knowledge.",
        year: "2025 — ongoing",
        role: "Design & engineering",
        status: "live",
        featured: false,
        stack: ["AI SDK", "Groq", "React", "Server actions"],
        highlights: [
            "One chat widget codebase serves the company site, the blog and the portfolio, each with its own system prompt and scope.",
            "Streaming responses with markdown rendering, code highlighting and mermaid/math support.",
            "Prompt-per-surface configuration keeps tone and knowledge boundaries separate per deployment.",
        ],
        features: [
            {
                title: "Shared streaming stack",
                description:
                    "The same React chat surface and server streaming route are reused across deployments — only the prompt and knowledge base differ.",
            },
            {
                title: "Rich markdown output",
                description:
                    "Answers render code blocks, tables, math and diagrams inline instead of pushing users to paste plain text.",
            },
            {
                title: "Scope discipline",
                description:
                    "Every assistant is restricted to its surface's topics, with refusal prompts for anything outside its remit.",
            },
        ],
        architecture: [
            "Server-side streaming route per app; provider keys stay server-only.",
            "Per-surface system prompts versioned with the app code.",
        ],
        links: [],
    },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}
