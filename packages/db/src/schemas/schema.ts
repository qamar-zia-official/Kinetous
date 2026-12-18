import { createBlogTable } from "@repo/blog-core/table";
import { user } from "./auth-schema";

/**
 * The Kinetous blog table: the shared `blogs` schema from @repo/blog-core with
 * an author column attached to the better-auth user table.
 *
 * The portfolio blog (@repo/portfolio-db) builds the same table without the
 * author column. Keep the two in sync through the shared factory only — don't
 * redefine columns here.
 */
export const blogTable = createBlogTable({ author: () => user.id });

// The pgEnum has to be visible to drizzle-kit from the schema entry itself,
// or generate() thinks the blog_status type is unused and drops it.
export { blogStatus } from "@repo/blog-core/table";

export {
    account,
    authRelations,
    session,
    user,
    verification,
} from "./auth-schema";
