import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const seriesTable = sqliteTable("series", {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text(),
  description: text(),
});