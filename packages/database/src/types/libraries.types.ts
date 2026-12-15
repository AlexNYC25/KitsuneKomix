import type { librariesTable } from "../schemas";

/** A full row from the libraries table. */
export type Library = typeof librariesTable.$inferSelect;

/** Shape accepted when inserting a new library row. */
export type LibraryInsert = typeof librariesTable.$inferInsert;

/** Fields updateLibrary can change; the name is the locator, omitted fields stay unchanged. */
export type LibraryUpdate = Partial<Omit<LibraryInsert, "name">>;