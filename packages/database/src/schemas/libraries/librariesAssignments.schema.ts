import { relations } from "drizzle-orm";
import { integer, sqliteTable } from "drizzle-orm/sqlite-core";

import { librariesTable } from "./libraries.schema";
import { userTable } from "../auth/users.schema";

export const librariesAssignmentsTable = sqliteTable("libraries_assignments", {
  id: integer().primaryKey({ autoIncrement: true }),
  libraryId: integer().notNull(),
  userId: integer().notNull(),
});

export const librariesAssignmentsRelations = relations(librariesAssignmentsTable, ({ one }) => ({
  library: one(librariesTable, {
    fields: [librariesAssignmentsTable.libraryId],
    references: [librariesTable.id],
  }),
}));

export const librariesAssignmentsUserRelations = relations(librariesAssignmentsTable, ({ one }) => ({
  user: one(userTable, {
    fields: [librariesAssignmentsTable.userId],
    references: [userTable.id],
  }),
}));