import { after, describe, it } from "node:test";
import assert from "node:assert/strict";

import { eq } from "drizzle-orm";

import { db, getSetting, settingsTable, updateSetting, WORKER_HEARTBEAT_SETTING } from "../src";

describe("getSetting", async () => {
	const testSettingName = "__test_get_setting__";

	db.delete(settingsTable).where(eq(settingsTable.name, testSettingName)).run();

	it("returns the row found by its unique name", async () => {
		const timestamp = new Date();
		db.insert(settingsTable)
			.values({ name: testSettingName, active: true, timestamp })
			.run();

		const found = await getSetting(testSettingName);

		assert.ok(found);
		assert.equal(found.name, testSettingName);
		assert.equal(found.active, true);
		assert.ok(found.timestamp);
		assert.equal(found.timestamp.getTime(), timestamp.getTime());
	});

	it("returns the seeded worker_heartbeat setting", async () => {
		const heartbeat = await	getSetting(WORKER_HEARTBEAT_SETTING);

		assert.ok(heartbeat);
		assert.equal(heartbeat.name, WORKER_HEARTBEAT_SETTING);
	});

	it("returns undefined when no setting matches the name", async () => {
		const found = await getSetting("__does_not_exist__");

		assert.equal(found, undefined);
	});

	after(() => {
		db.delete(settingsTable).where(eq(settingsTable.name, testSettingName)).run();
	});
});

describe("updateSetting", async () => {
	const testSettingName = "__test_update_setting__";

	db.delete(settingsTable).where(eq(settingsTable.name, testSettingName)).run();

	it("updates the row found by its unique name and returns it", async () => {
		db.insert(settingsTable).values({ name: testSettingName }).run();

		const timestamp = new Date();
		const updated = await updateSetting(testSettingName, {
			active: true,
			timestamp,
		});

		assert.ok(updated);
		assert.equal(updated.name, testSettingName);
		assert.equal(updated.active, true);
		assert.ok(updated.timestamp);
		assert.equal(updated.timestamp.getTime(), timestamp.getTime());
	});

	it("leaves fields not provided unchanged", async () => {
		const later = new Date(Date.now() + 60_000);
		const updated = await updateSetting(testSettingName, { timestamp: later });

		assert.ok(updated);
		assert.equal(updated.active, true);
		assert.ok(updated.timestamp);
		assert.equal(updated.timestamp.getTime(), later.getTime());
	});

	it("returns undefined when no setting matches the name", async () => {
		const updated = await updateSetting("__does_not_exist__", { active: false });

		assert.equal(updated, undefined);
	});

	after(() => {
		db.delete(settingsTable).where(eq(settingsTable.name, testSettingName)).run();
	});
});
