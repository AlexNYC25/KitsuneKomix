import { foreignKey, index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/**
 * Publisher/imprint lookup table. An imprint points back at its parent
 * publisher through `imprintParentId`.
 *
 * The self reference is declared with the table-level `foreignKey()` helper
 * rather than `column.references()`: referencing `publishersTable` inside its
 * own initializer makes the const circularly typed (TS7022) and loses column
 * inference. The extra-config callback already receives this table's columns.
 */
export const publishersTable = sqliteTable(
  "publishers",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    name: text(),
    imprint: integer({ mode: "boolean" }).notNull().default(false),
    imprintParentId: integer(),
  },
  (t) => [
    foreignKey({
      columns: [t.imprintParentId],
      foreignColumns: [t.id],
      name: "publishers_imprint_parent_id_fk",
    }).onDelete("set null"),
    index("publishers_imprint_parent_id_idx").on(t.imprintParentId),
  ],
);
