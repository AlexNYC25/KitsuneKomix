import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const genresTable = sqliteTable("genres", {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text(),
  description: text(),
});