/** Skill groups rendered on the home and about pages. */

export type SkillGroup = {
    title: string;
    blurb: string;
    items: string[];
};

export const skillGroups: SkillGroup[] = [
    {
        title: "Product engineering",
        blurb: "Shipping complete products, not just screens.",
        items: [
            "Next.js / React",
            "TypeScript",
            "Node.js",
            "Server actions & RSC",
            "Design systems",
            "Turborepo monorepos",
        ],
    },
    {
        title: "Backend & data",
        blurb: "Systems that stay correct under real traffic.",
        items: [
            "PostgreSQL",
            "Drizzle ORM",
            "API design & integrations",
            "Webhooks & queues",
            "Auth (better-auth)",
            "Background jobs",
        ],
    },
    {
        title: "Applied AI",
        blurb: "AI that earns its place in a workflow.",
        items: [
            "AI SDK / streaming chat",
            "RAG & embeddings",
            "Prompt engineering",
            "Agents & tool use",
            "Content pipelines",
            "Evals & guardrails",
        ],
    },
    {
        title: "Commerce & ops",
        blurb: "E-commerce is the domain, automation is the habit.",
        items: [
            "Shopify & headless stores",
            "Fulfillment automation",
            "Inventory sync",
            "Returns & reverse logistics",
            "SEO engineering",
            "Analytics & reporting",
        ],
    },
];
