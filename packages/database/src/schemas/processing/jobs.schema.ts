import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { comicsTable } from "../comics/comics.schema";
import { seriesTable } from "../series/series.schema";
import { librariesTable } from "../libraries/libraries.schema";

export const jobStatuses = [
  "found",
  "sorting",
  "parsing_filename",
  "parsing_metadata",
  "parsing_pages",
  "generating_thumbnail",
  "completed",
  "failed",
] as const;

/**
 * Processing queue. The three links are nullable on purpose: a job is created
 * when a file is found and only gains a comic/series/library as it is sorted.
 * They use `set null` so deleting a comic keeps its job history.
 */
export const jobsTable = sqliteTable(
  "jobs",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    filePath: text(),
    createdAt: integer({ mode: "timestamp_ms" }),
    updatedAt: integer({ mode: "timestamp_ms" }),
    status: text("status", { enum: jobStatuses }).default("found").notNull(),
    errorMessage: text(),
    comicId: integer().references(() => comicsTable.id, { onDelete: "set null" }),
    seriesId: integer().references(() => seriesTable.id, { onDelete: "set null" }),
    libraryId: integer().references(() => librariesTable.id, { onDelete: "set null" }),
  },
  (t) => [
    index("jobs_comic_id_idx").on(t.comicId),
    index("jobs_series_id_idx").on(t.seriesId),
    index("jobs_library_id_idx").on(t.libraryId),
  ],
);
