import {
    pgTable,
    text,
    boolean,
    timestamp,
    uuid,
    pgEnum,
    type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const blogStatus = pgEnum("blog_status", [
    "draft",
    "published",
    "scheduled",
    "archived",
]);

/**
 * The canonical `blogs` table definition, shared by both blog databases.
 *
 * - `@repo/db` (Kinetous blog) builds it with an `author` column, FK'd onto the
 *   better-auth `user` table.
 * - `@repo/portfolio-db` (personal portfolio) builds it with no author column —
 *   the portfolio blog is not user-backed.
 *
 * The two overloads exist because a conditional column spread gives the
 * author-less variant a phantom `authorId` in its inferred row types; separate
 * `pgTable` calls per branch keep both variants' `$inferSelect`/`$inferInsert`
 * exact.
 */
function buildBaseTable() {
    return pgTable("blogs", {
        id: uuid("id").defaultRandom().primaryKey(),
        title: text("title").notNull(),

        visible: boolean("visible").notNull().default(false),
        featured: boolean("featured").notNull().default(false),

        metaTitle: text("meta_title").notNull(),
        metaDescription: text("meta_description").notNull(),

        canonicalUrls: text("canonical_urls")
            .array()
            .default(sql`ARRAY[]::text[]`),

        slug: text("slug").notNull().unique(),

        excerpt: text("excerpt").notNull(),

        coverImage: text("cover_image").notNull(),

        tags: text("tags").array().default(sql`ARRAY[]::text[]`),

        status: blogStatus("status").notNull().default("draft"),

        createdAt: timestamp("created_at").notNull().defaultNow(),

        publishedAt: timestamp("published_at"),

        updatedAt: timestamp("updated_at")
            .notNull()
            .defaultNow()
            .$onUpdate(() => new Date()),

        body: text("body"),
    });
}

function buildAuthorTable(author: () => AnyPgColumn) {
    return pgTable("blogs", {
        id: uuid("id").defaultRandom().primaryKey(),
        title: text("title").notNull(),

        visible: boolean("visible").notNull().default(false),
        featured: boolean("featured").notNull().default(false),

        metaTitle: text("meta_title").notNull(),
        metaDescription: text("meta_description").notNull(),

        canonicalUrls: text("canonical_urls")
            .array()
            .default(sql`ARRAY[]::text[]`),

        slug: text("slug").notNull().unique(),

        excerpt: text("excerpt").notNull(),

        coverImage: text("cover_image").notNull(),

        tags: text("tags").array().default(sql`ARRAY[]::text[]`),

        authorId: text("author").notNull().references(author),

        status: blogStatus("status").notNull().default("draft"),

        createdAt: timestamp("created_at").notNull().defaultNow(),

        publishedAt: timestamp("published_at"),

        updatedAt: timestamp("updated_at")
            .notNull()
            .defaultNow()
            .$onUpdate(() => new Date()),

        body: text("body"),
    });
}

export function createBlogTable(): ReturnType<typeof buildBaseTable>;
export function createBlogTable(options: {
    author: () => AnyPgColumn;
}): ReturnType<typeof buildAuthorTable>;
export function createBlogTable(options?: { author?: () => AnyPgColumn }) {
    return options?.author
        ? buildAuthorTable(options.author)
        : buildBaseTable();
}

/**
 * Author-less instance used as the canonical shape for the shared editor form
 * schema (the form never collects an author — the server owns that decision).
 */
export const blogReferenceTable = createBlogTable();
