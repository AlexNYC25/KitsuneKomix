import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { comicsTable } from "./comics.schema";

export const pagesTypes = [
  "front_cover",
  "inner_cover",
  "roundup",
  "story",
  "advertisement",
  "editorial",
  "letters",
  "preview",
  "back_cover",
  "other",
  "delete",
] as const;

/**
 * Pages extracted from a comic archive. A comic owns many page rows; each page
 * belongs to exactly one comic.
 */
export const pagesTable = sqliteTable(
  "pages",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    comicId: integer()
      .notNull()
      .references(() => comicsTable.id, { onDelete: "cascade" }),
    pageNumber: integer(),
    imageUrl: text(),
    type: text("type", { enum: pagesTypes }).notNull().default("story"),
    doublePage: integer({ mode: "boolean" }).default(false),
    imageSize: integer(),
    imageWidth: integer(),
    imageHeight: integer(),
    // key - Not defined in the schema
    // bookmark - used by comicrack not sure if we need it
  },
  (t) => [
    // Covers filtering by comicId and reading a comic's pages in order.
    index("pages_comic_id_page_number_idx").on(t.comicId, t.pageNumber),
  ],
);
