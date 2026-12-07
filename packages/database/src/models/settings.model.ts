import { eq } from "drizzle-orm";

import { db } from "../db";
import { settingsTable } from "../schemas";
import type { Setting, SettingUpdate } from "../types";

/**
 * Fetches the setting identified by its unique name.
 *
 * Returns the row, or undefined if no setting with that name exists.
 */
export function getSetting(name: string): Setting | undefined {
	return db
		.select()
		.from(settingsTable)
		.where(eq(settingsTable.name, name))
		.get();
}

/**
 * Updates the setting identified by its unique name.
 *
 * At least one field must be provided; omitted fields are left unchanged.
 * Returns the updated row, or undefined if no setting with that name exists.
 */
export function updateSetting(
	name: string,
	values: SettingUpdate,
): Setting | undefined {
	return db
		.update(settingsTable)
		.set(values)
		.where(eq(settingsTable.name, name))
		.returning()
		.get();
}
