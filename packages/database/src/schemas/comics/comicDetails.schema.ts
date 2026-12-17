import { relations } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { comicsTable } from "../comics/comics.schema";

export const comicDetailsTable = sqliteTable("comic_details", {
  id: integer().primaryKey({ autoIncrement: true }),
  comicId: integer(),
  title: text(),
  series: text(),
  number: text(),
  count: text(),
  volume: text(),
  alternateSeries: text(),
  alternateNumber: text(),
  alternateCount: text(),
  summary: text(),
  notes: text(),
  year: text(),
  month: text(),
  day: text(),
  web: text(),
  pageCount: text(),
  language: text(),
  format: text(),
  blackAndWhite: integer({ mode: "boolean" }).default(false),
  manga: integer({ mode: "boolean" }).default(false),
  readingDirection: text(),
  ageRating: text(),
  communityRating: text(),
  mainCharacterTeam: text(),
  review: text(),
  createdAt: integer({ mode: "timestamp_ms" }),
  updatedAt: integer({ mode: "timestamp_ms" }),
  
});