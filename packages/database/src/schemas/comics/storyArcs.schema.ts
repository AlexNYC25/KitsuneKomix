import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const storyArcsTable = sqliteTable("story_arcs", {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text(),
  description: text(),
});