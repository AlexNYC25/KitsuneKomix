import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const contentsTable = sqliteTable("contents", {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text(),
  description: text(),
  character: integer({ mode: "boolean" }).default(false),
  team: integer({ mode: "boolean" }).default(false),
  location: integer({ mode: "boolean" }).default(false)
});