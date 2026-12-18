import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { blogReferenceTable, blogStatus } from "./table";

/**
 * Zod insert/update schemas generated from whatever `blogs` table the host
 * package passes in. Both databases generate identical schemas except that the
 * user-backed one also carries `authorId`.
 */
export function createBlogSchemas(blogTable: typeof blogReferenceTable) {
    // NOTE: drizzle-zod's refine syntax has changed between versions.
    // If this doesn't typecheck against your installed version, drop the
    // second arg and just do createInsertSchema(blogTable) — you'll lose
    // the custom messages but keep the type-level validation.
    const insertBlogSchema = createInsertSchema(blogTable, {
        title: (schema) => schema.min(1, "Title is required"),
        metaTitle: (schema) => schema.min(1, "Meta title is required"),
        metaDescription: (schema) => schema.min(1, "Meta description is required"),
        slug: (schema) => schema.min(1, "Slug is required"),
        excerpt: (schema) => schema.min(1, "Excerpt is required"),
        coverImage: (schema) => schema,
        body: (schema) => schema.min(0, "Body is required"),
        tags: () => z.array(z.string()).default([]),
        canonicalUrls: () => z.array(z.string()).default([]),
    });

    const updateBlogSchema = insertBlogSchema.partial().extend({
        id: z.string().uuid(),
    });

    return { insertBlogSchema, updateBlogSchema };
}

/**
 * The publish editor's article-meta form schema.
 *
 * Generated from the author-less reference table so it stays in sync with the
 * canonical columns and works identically for both databases — the form never
 * collects `authorId`; the server-side actions own that. `.pick()` down to what
 * the form actually renders (id, body and the timestamps are handled by the
 * editor), then `.extend()` with UI-only constraints the DB itself doesn't
 * enforce: slug shape, and the character limits search engines truncate at.
 */
const formBase = createInsertSchema(blogReferenceTable);

export const blogMetaFormSchema = formBase
    .pick({
        title: true,
        slug: true,
        excerpt: true,
        metaTitle: true,
        metaDescription: true,
        coverImage: true,
        visible: true,
        featured: true,
        status: true,
        tags: true,
        canonicalUrls: true,
    })
    .extend({
        title: z.string().min(1, "Title is required").max(200),
        slug: z
            .string()
            .min(1, "Slug is required")
            .regex(
                /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                "Use lowercase letters, numbers, and hyphens only",
            ),
        excerpt: z
            .string()
            .min(1, "Excerpt is required")
            .max(300, "Keep excerpts under 300 characters"),
        metaTitle: z
            .string()
            .min(1, "Meta title is required")
            .max(
                70,
                "Titles over ~70 characters get truncated in search results",
            ),
        metaDescription: z
            .string()
            .min(1, "Meta description is required")
            .max(
                160,
                "Descriptions over ~160 characters get truncated in search results",
            ),
        coverImage: z.string(),
        canonicalUrls: z.array(z.string()),
        tags: z.array(z.string().min(1)),
        // Reads off blogStatus.enumValues instead of retyping the list,
        // so adding a status in the DB enum doesn't silently desync this.
        status: z.enum(blogStatus.enumValues).default("draft"),
    });

export type BlogMetaValues = z.infer<typeof blogMetaFormSchema>;

export const blogMetaDefaults: BlogMetaValues = {
    title: "",
    slug: "",
    excerpt: "",
    metaTitle: "",
    metaDescription: "",
    coverImage: "",
    visible: false,
    featured: false,
    status: "draft",
    tags: [],
    canonicalUrls: [],
};
