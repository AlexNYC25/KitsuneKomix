import { index, integer, sqliteTable, uniqueIndex } from "drizzle-orm/sqlite-core";

import { comicsTable } from "./comics.schema";
import { storyArcsTable } from "./storyArcs.schema";

/**
 * Mapping table between comics and story arcs. One row per (comic, arc) pair.
 * The row carries ordering payload (`position`), so the surrogate `id` stays.
 */
export const comicsStoryArcsTable = sqliteTable(
  "comic_story_arcs",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    comicId: integer()
      .notNull()
      .references(() => comicsTable.id, { onDelete: "cascade" }),
    storyArcId: integer()
      .notNull()
      .references(() => storyArcsTable.id, { onDelete: "cascade" }),
    position: integer(),
  },
  (t) => [
    uniqueIndex("comic_story_arcs_comic_id_story_arc_id_unique").on(t.comicId, t.storyArcId),
    index("comic_story_arcs_story_arc_id_idx").on(t.storyArcId),
    // Fetching an arc's comics in reading order.
    index("comic_story_arcs_comic_id_position_idx").on(t.comicId, t.position),
  ],
);
