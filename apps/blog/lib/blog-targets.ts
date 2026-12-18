import type { BlogApi } from "@repo/blog-core/types";
import { getBlog as getWebBlog } from "@repo/db/blog/get-blog";
import { addBlog as addWebBlog, updateBlog as updateWebBlog } from "./actions/blog";
import { getBlog as getPortfolioBlog } from "@repo/portfolio-db/blog/get-blog";
import {
    addPortfolioBlog,
    updatePortfolioBlog,
} from "./actions/portfolio";

/**
 * The publish targets.
 *
 * One publishing app (this one) serves both blogs. Each target owns a
 * different database and, where needed, different auth expectations:
 *
 * - `web` — the Kinetous blog DB (`@repo/db`). User-backed: writes are
 *   authenticated, ownership-checked and attributed server-side.
 * - `portfolio` — the portfolio blog DB (`@repo/portfolio-db`). No user
 *   table, no auth; anyone with the publish URL can write.
 *
 * The schemas are otherwise identical (built from the shared
 * `@repo/blog-core` table factory), and the editor UI (`@repo/blog-editor`)
 * is shared by both — only the bound server actions differ.
 */
export const blogTargets = {
    web: {
        id: "web",
        label: "Kinetous blog",
        description: "kinetous.com blog — user-backed",
        requiresUser: true,
        api: {
            getBlog: getWebBlog,
            addBlog: addWebBlog,
            updateBlog: updateWebBlog,
        } satisfies BlogApi,
    },
    portfolio: {
        id: "portfolio",
        label: "Portfolio blog",
        description: "Personal portfolio blog — no users",
        requiresUser: false,
        api: {
            getBlog: getPortfolioBlog,
            addBlog: addPortfolioBlog,
            updateBlog: updatePortfolioBlog,
        } satisfies BlogApi,
    },
} as const;

export type BlogTargetId = keyof typeof blogTargets;

export function isBlogTargetId(value: string): value is BlogTargetId {
    return value in blogTargets;
}
