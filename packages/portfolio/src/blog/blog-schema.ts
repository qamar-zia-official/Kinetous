import { createBlogSchemas } from "@repo/blog-core/schemas";
import { z } from "zod";
import { blogTable } from "../schemas/schema";

export const { insertBlogSchema, updateBlogSchema } =
    createBlogSchemas(blogTable);

export type BlogInsert = z.infer<typeof insertBlogSchema>;
export type BlogUpdate = z.infer<typeof updateBlogSchema>;
