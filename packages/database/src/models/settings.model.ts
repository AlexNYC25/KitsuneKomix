import { eq } from "drizzle-orm";

import { db } from "../db";
import { settingsTable } from "../schemas";

export type SettingUpdate = {
	active?: boolean | null;
	timestamp?: Date | null;
};

/**
 * Updates the setting identified by its unique name.
 *
 * At least one field must be provided; omitted fields are left unchanged.
 * Returns the updated row, or undefined if no setting with that name exists.
 */
export function updateSetting(
	name: string,
	values: SettingUpdate,
): typeof settingsTable.$inferSelect | undefined {
	return db
		.update(settingsTable)
		.set(values)
		.where(eq(settingsTable.name, name))
		.returning()
		.get();
}
