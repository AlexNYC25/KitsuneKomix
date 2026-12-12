import { z } from "zod";

export const dbSchema = z.object({
  // One shared database for the monorepo, at the repo root. Relative paths
  // resolve against the process cwd, and every consumer (apps/*, packages/*)
  // sits exactly two levels below the root — three levels escaped the repo.
  DATABASE_URL: z.url().default("../../database.sqlite")
});

export type DbConfig = z.output<typeof dbSchema>
