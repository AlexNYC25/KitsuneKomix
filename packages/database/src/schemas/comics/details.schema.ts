import { integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

import { comicsTable } from "./comics.schema";

export const comicDetailsTable = sqliteTable(
  "comic_details",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    comicId: integer()
      .notNull()
      .references(() => comicsTable.id, { onDelete: "cascade" }),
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
    review: text(),
    scanInfo: text(),
    gtin: text(),
    createdAt: integer({ mode: "timestamp_ms" }),
    updatedAt: integer({ mode: "timestamp_ms" }),
  },
  (t) => [
    uniqueIndex("comic_details_comic_id_unique").on(t.comicId),
  ],
);
