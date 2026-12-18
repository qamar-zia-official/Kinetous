export {
    blogMetaFormSchema as articleMetaSchema,
    blogMetaDefaults as articleMetaDefaults,
} from "@repo/blog-core/schemas";

export type { BlogMetaValues } from "@repo/blog-core/schemas";

import { blogMetaFormSchema } from "@repo/blog-core/schemas";

/** Convenience re-export for hooks that need the schema object directly. */
export const articleMetaFormSchema = blogMetaFormSchema;
