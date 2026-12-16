import { relations } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { comicsTable } from "../comics/comics.schema";

export const jobStatuses = [
  'found', 
  'sorting', 
  'parsing_filename',
  'parsing_metadata',
  'parsing_pages',
  'generating_thumbnail',
  'completed',
  'failed',
] as const;

export const jobsTable = sqliteTable("jobs", {
  id: integer().primaryKey({ autoIncrement: true }),
  filePath: text(),
  createdAt: integer({ mode: "timestamp_ms" }),
  updatedAt: integer({ mode: "timestamp_ms" }),
  status: text('status', { enum: jobStatuses }).default('found').notNull(),
  errorMessage: text(),
  comicId: integer(),
  seriesId: integer(),
  libraryId: integer(),
});

export const jobRelations = relations(jobsTable, ({ one }) => ({
  comic: one(comicsTable, {
    fields: [jobsTable.comicId],
    references: [comicsTable.id],
  }),
  series: one(jobsTable, {
    fields: [jobsTable.seriesId],
    references: [jobsTable.id],
  }),
  library: one(jobsTable, {
    fields: [jobsTable.libraryId],
    references: [jobsTable.id],
  }),
}));