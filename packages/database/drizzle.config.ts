import { relative } from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "drizzle-kit";

import { databaseUrl } from "kitsune-config";

// Absolute schema, but `out` MUST stay cwd-relative: drizzle-kit reads
// snapshots via `"./" + path` in validateWithReport, which explodes
// (ENOENT ".//Users/...") when out is absolute. Resolving against
// process.cwd() keeps it correct when the config is used from other
// workspace dirs (e.g. the nuxt app runs `drizzle-kit migrate` at boot).
export default defineConfig({
  dialect: "sqlite",
  schema: fileURLToPath(new URL("./src/schemas", import.meta.url)),
  out: relative(process.cwd(), fileURLToPath(new URL("./drizzle", import.meta.url))),
  dbCredentials: {
    url: databaseUrl,
  },
});
