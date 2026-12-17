import { relations } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { comicsTable } from "../comics/comics.schema";

export const comicMetadataTypes = [
  "comicinfo.xml",
] as const;

export const comicMetadataFilesTable = sqliteTable("comic_metadata_files", {
  id: integer().primaryKey({ autoIncrement: true }),
  filePath: text(),
  createdAt: integer({ mode: "timestamp_ms" }),
  updatedAt: integer({ mode: "timestamp_ms" }),
  type: text('type', { enum: comicMetadataTypes }).notNull(),
  comicId: integer(),
});

export const comicMetadataBookRelations = relations(comicMetadataFilesTable, ({ one }) => ({
  comic: one(comicsTable, {
    fields: [comicMetadataFilesTable.comicId],
    references: [comicsTable.id],
  }),
}));
