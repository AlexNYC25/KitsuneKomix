import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const groupsTable = sqliteTable("groups", {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text(),
  description: text(),
});