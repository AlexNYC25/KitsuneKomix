import { eq } from "drizzle-orm";

import { db } from "../db";
import { userTable } from "../schemas";
import type { User } from "../types";

export const getAdminUsers = async (): Promise<User[] | undefined> => {
  return await db
    .select()
    .from(userTable)
    .where(eq(userTable.admin, true))
}