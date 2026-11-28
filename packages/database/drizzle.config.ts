import { fileURLToPath } from "node:url";

import { defineConfig } from "drizzle-kit";

import { databaseUrl } from "kitsune-config";

export default defineConfig({
  dialect: "sqlite",
  schema: fileURLToPath(new URL("./src/schemas", import.meta.url)),
  // Absolute: drizzle-kit resolves `out` against the process cwd, but this
  // config is also used from other workspace dirs (e.g. the nuxt app runs
  // `drizzle-kit migrate` at boot to initialize its own sqlite file).
  out: fileURLToPath(new URL("./drizzle", import.meta.url)),
  dbCredentials: {
    url: databaseUrl,
  },
});
