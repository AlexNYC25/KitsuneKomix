// https://nuxt.com/docs/api/configuration/nuxt-config
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite"

// The canonical env file for the monorepo lives at the repository root
// (regenerate it with: pnpm --filter kitsune-config gen:env). Nuxt only
// auto-loads .env files from this app directory, so load the shared root
// file here; this runs in the CLI process before Nitro serves any route,
// which is what parseNodeEnv()/parseDbEnv() see via process.env.
// dotenv never overwrites variables that already exist, so real process
// env vars (and deploy-time overrides) still win.
dotenv.config({ path: fileURLToPath(new URL("../../.env", import.meta.url)), quiet: true });

export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
	css: ["~/assets/css/main.css"],
	runtimeConfig: {
		dbFileName: "database.sqlite",
		betterAuthSecret: "your_secret_key_here",
		betterAuthUrl: "http://localhost:3000",
	},
	vite: {
		plugins: [
			tailwindcss()
		]
	}
});
