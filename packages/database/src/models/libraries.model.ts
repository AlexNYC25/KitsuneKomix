import { eq } from "drizzle-orm";

import { db } from "../db";
import { librariesTable } from "../schemas";
import type { Library, LibraryUpdate } from "../types";

/**
 * Fetches the library identified by its unique id.
 *
 * Returns the row, or undefined if no library with that id exists.
 */
export const getLibrary = async (id: number): Promise<Library | undefined> => {
  const [library] = await db
    .select()
    .from(librariesTable)
    .where(eq(librariesTable.id, id))
    .limit(1)

  return library;
}

/**
 * Fetches all libraries registered (enabled and disabled)
 * 
 * @param page The page number of results requested
 * @param pageSize The size of the pages being used
 * @returns 
 */
export const getAllLibraries = async (page: number = 1, pageSize: number = 20): Promise<Library[]> => {
  const libraries = await db
    .select()
    .from(librariesTable)
    .offset(page * pageSize)
    .limit(page)

  return libraries
}

/**
 * Updates the library identified by its unique id.
 *
 * At least one field must be provided; omitted fields are left unchanged.
 * Returns the updated row, or undefined if no library with that id exists.
 */
export const updateLibrary = async (
  id: number,
  values: LibraryUpdate,
): Promise<Library | undefined> => {
  const [library] = await db
    .update(librariesTable)
    .set(values)
    .where(eq(librariesTable.id, id))
    .returning()

  return library;
}

