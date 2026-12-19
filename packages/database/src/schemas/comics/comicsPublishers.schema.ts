import { index, integer, sqliteTable, uniqueIndex } from "drizzle-orm/sqlite-core";

import { comicsTable } from "./comics.schema";
import { publishersTable } from "./publishers.schema";

/**
 * Mapping table between comics and publishers. One row per (comic, publisher)
 * pair; a comic keeps its own row per publisher/imprint it is credited to.
 */
export const comicPublishersTable = sqliteTable(
  "comic_publishers",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    comicId: integer()
      .notNull()
      .references(() => comicsTable.id, { onDelete: "cascade" }),
    publisherId: integer()
      .notNull()
      .references(() => publishersTable.id, { onDelete: "cascade" }),
  },
  (t) => [
    uniqueIndex("comic_publishers_comic_id_publisher_id_unique").on(t.comicId, t.publisherId),
    index("comic_publishers_publisher_id_idx").on(t.publisherId),
  ],
);
