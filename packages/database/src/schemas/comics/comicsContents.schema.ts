import { index, integer, sqliteTable, uniqueIndex } from "drizzle-orm/sqlite-core";

import { comicsTable } from "./comics.schema";
import { contentsTable } from "./contents.schema";

/**
 * Mapping table between comics and contents.
 *
 * One row per (comic, content) pair: a comic can have many rows, and each row
 * resolves to exactly one row of `contents`. The surrogate `id` stays because
 * the row carries its own payload (`mainCharacterOrTeam`), so it is an
 * associative entity rather than a pure link.
 *
 * Relations for this table live in ../relations.ts (one block per table).
 */
export const comicContentsTable = sqliteTable(
  "comic_contents",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    comicId: integer()
      .notNull()
      .references(() => comicsTable.id, { onDelete: "cascade" }),
    contentId: integer()
      .notNull()
      .references(() => contentsTable.id, { onDelete: "cascade" }),
    mainCharacterOrTeam: integer({ mode: "boolean" }).notNull().default(false),
  },
  (t) => [
    uniqueIndex("comic_contents_comic_id_content_id_unique").on(t.comicId, t.contentId),
    index("comic_contents_content_id_idx").on(t.contentId),
  ],
);
