import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

/** Setting name used by the worker app's heartbeat task to track liveness. */
export const WORKER_HEARTBEAT_SETTING = "worker_heartbeat";

export const settingsTable = sqliteTable("settings", {
	name: text().primaryKey(),
	active: integer({ mode: "boolean" }),
	timestamp: integer({ mode: "timestamp_ms" }),
});
