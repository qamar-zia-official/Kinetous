import { createBlogTable } from "@repo/blog-core/table";

/**
 * The portfolio blog table: the shared `blogs` schema from @repo/blog-core
 * with NO author column — the portfolio blog is not user-backed, so there is
 * no user/session/auth table on this database at all.
 *
 * The Kinetous blog (@repo/db) builds the same table with an author column.
 * Keep the two in sync through the shared factory only — don't redefine
 * columns here.
 */
export const blogTable = createBlogTable();

// The pgEnum has to be visible to drizzle-kit from the schema entry itself,
// or generate() thinks the blog_status type is unused and drops it.
export { blogStatus } from "@repo/blog-core/table";
