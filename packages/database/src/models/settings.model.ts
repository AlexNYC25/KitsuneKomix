import { eq } from "drizzle-orm";

import { db } from "../db";
import { settingsTable } from "../schemas";
import type { Setting, SettingUpdate } from "../types";

/**
 * Fetches the setting identified by its unique name.
 *
 * Returns the row, or undefined if no setting with that name exists.
 */
export const getSetting = async (name: string): Promise<Setting | undefined> => {
	const [setting] = await db
		.select()
		.from(settingsTable)
		.where(eq(settingsTable.name, name))
		.limit(1)

	return setting
}

/**
 * Updates the setting identified by its unique name.
 *
 * At least one field must be provided; omitted fields are left unchanged.
 * Returns the updated row, or undefined if no setting with that name exists.
 */
export const updateSetting = async (
	name: string,
	values: SettingUpdate,
): Promise<Setting | undefined> => {
	const [setting] = await db
		.update(settingsTable)
		.set(values)
		.where(eq(settingsTable.name, name))
		.returning()

	return setting
}
