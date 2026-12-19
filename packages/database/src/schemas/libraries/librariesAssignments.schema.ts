import { index, integer, sqliteTable, uniqueIndex } from "drizzle-orm/sqlite-core";

import { librariesTable } from "./libraries.schema";
import { userTable } from "../auth/users.schema";

/**
 * Mapping table between libraries and users. One row per (library, user) pair:
 * a library can be assigned to many users, and a user can see many libraries.
 */
export const librariesAssignmentsTable = sqliteTable(
  "libraries_assignments",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    libraryId: integer()
      .notNull()
      .references(() => librariesTable.id, { onDelete: "cascade" }),
    userId: integer()
      .notNull()
      .references(() => userTable.id, { onDelete: "cascade" }),
  },
  (t) => [
    uniqueIndex("libraries_assignments_library_id_user_id_unique").on(t.libraryId, t.userId),
    index("libraries_assignments_user_id_idx").on(t.userId),
  ],
);
