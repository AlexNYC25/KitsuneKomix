import type { settingsTable } from "../schemas";

/** A full row from the settings table. */
export type Setting = typeof settingsTable.$inferSelect;

/** Shape accepted when inserting a new setting row. */
export type SettingInsert = typeof settingsTable.$inferInsert;

/** Fields updateSetting can change; the name is the locator, omitted fields stay unchanged. */
export type SettingUpdate = Partial<Omit<SettingInsert, "name">>;
