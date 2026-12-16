import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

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