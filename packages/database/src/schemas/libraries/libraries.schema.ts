import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const librariesTable = sqliteTable("libraries", {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  path: text().notNull(),
  enabled: integer({ mode: "boolean" }).default(true)
});