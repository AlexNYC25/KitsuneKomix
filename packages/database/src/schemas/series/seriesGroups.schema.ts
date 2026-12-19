import { index, integer, sqliteTable, uniqueIndex } from "drizzle-orm/sqlite-core";

import { seriesTable } from "./series.schema";
import { groupsTable } from "./groups.schema";

/**
 * Mapping table between series and groups. One row per (series, group) pair.
 */
export const seriesGroupsTable = sqliteTable(
  "series_groups",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    seriesId: integer()
      .notNull()
      .references(() => seriesTable.id, { onDelete: "cascade" }),
    groupId: integer()
      .notNull()
      .references(() => groupsTable.id, { onDelete: "cascade" }),
  },
  (t) => [
    uniqueIndex("series_groups_series_id_group_id_unique").on(t.seriesId, t.groupId),
    index("series_groups_group_id_idx").on(t.groupId),
  ],
);
