import type { BlogApi } from "@repo/blog-core/types";

/** A publish destination: one shared editor, N databases. */
export type BlogTargetOption = {
    id: string;
    label: string;
    description?: string;
};

export type BlogEditorProps = {
    /** "new" or the slug of an existing article in the target database. */
    blogSlug: string;
    /** Target whose module loaded this page — the initial toggle state. */
    target: string;
    targets: BlogTargetOption[];
    /** One server-action API per target, bound by the host app. */
    blogApis: Record<string, BlogApi>;
    /**
     * Signed-in user id, resolved server-side by the host route. Only used
     * when `ownershipGate` is on (the user-backed blog).
     */
    viewerId?: string | null;
    /**
     * Locks loaded posts that belong to another author (and posts when not
     * signed in). The portfolio blog has no authors and leaves this off.
     */
    ownershipGate?: boolean;
    /** Route base for redirect-after-save; defaults to "/publish". */
    basePath?: string;
};
