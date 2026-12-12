import type { userTable } from "../schemas";

export type User = typeof userTable.$inferSelect;

export type UserInsert = typeof userTable.$inferInsert;

export type UserUpdate = Partial<Omit<UserInsert, "id">>;