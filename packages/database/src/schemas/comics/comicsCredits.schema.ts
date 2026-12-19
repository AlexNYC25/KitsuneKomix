import { index, integer, sqliteTable, uniqueIndex } from "drizzle-orm/sqlite-core";

import { comicsTable } from "./comics.schema";
import { creditsTable } from "./credits.schema";

/**
 * Mapping table between comics and credits. One row per (comic, credit) pair;
 * a credit row carries the role flags, so the same person can appear once per
 * role set.
 */
export const comicCreditsTable = sqliteTable(
  "comic_credits",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    comicId: integer()
      .notNull()
      .references(() => comicsTable.id, { onDelete: "cascade" }),
    creditId: integer()
      .notNull()
      .references(() => creditsTable.id, { onDelete: "cascade" }),
  },
  (t) => [
    uniqueIndex("comic_credits_comic_id_credit_id_unique").on(t.comicId, t.creditId),
    index("comic_credits_credit_id_idx").on(t.creditId),
  ],
);
