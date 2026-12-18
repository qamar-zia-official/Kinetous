/** Experience timeline, newest first. */

export type ExperienceItem = {
    period: string;
    title: string;
    org: string;
    description: string;
};

export const experience: ExperienceItem[] = [
    {
        period: "2024 — now",
        title: "Founder & engineer",
        org: "Kinetous",
        description:
            "Building an AI-native e-commerce engineering studio: custom storefronts, fulfillment and logistics automation, and the internal AI tooling that runs the business itself.",
    },
    {
        period: "2022 — 2024",
        title: "Fullstack developer",
        org: "Freelance & contract work",
        description:
            "Designed and shipped web products end to end — storefronts, dashboards, integrations and admin systems — owning everything from schema design to deployment.",
    },
    {
        period: "Ongoing",
        title: "Applied AI systems",
        org: "Personal & open work",
        description:
            "Streaming assistants, retrieval pipelines and content automation experiments, documented publicly on the blog.",
    },
];
