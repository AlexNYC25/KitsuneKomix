import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const creditsTable = sqliteTable("credits", {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text(),
  writer: integer({ mode: "boolean" }).default(false),
  penciller: integer({ mode: "boolean" }).default(false),
  inker: integer({ mode: "boolean" }).default(false),
  colorist: integer({ mode: "boolean" }).default(false),
  letterer: integer({ mode: "boolean" }).default(false),
  coverArtist: integer({ mode: "boolean" }).default(false),
  editor: integer({ mode: "boolean" }).default(false),
  translator: integer({ mode: "boolean" }).default(false),
  otherRole: text(),
});
