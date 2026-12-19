import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { comicsTable } from "./comics.schema";

export const comicMetadataTypes = ["comicinfo.xml"] as const;

/**
 * Metadata files that came with a comic archive. A single comic may have
 * several of these rows, so `comicId` is indexed but deliberately not unique.
 */
export const comicMetadataFilesTable = sqliteTable(
  "comic_metadata_files",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    filePath: text(),
    createdAt: integer({ mode: "timestamp_ms" }),
    updatedAt: integer({ mode: "timestamp_ms" }),
    type: text("type", { enum: comicMetadataTypes }).notNull(),
    comicId: integer()
      .notNull()
      .references(() => comicsTable.id, { onDelete: "cascade" }),
  },
  (t) => [index("comic_metadata_files_comic_id_idx").on(t.comicId)],
);
