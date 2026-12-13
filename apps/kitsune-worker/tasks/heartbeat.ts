import { updateSetting, WORKER_HEARTBEAT_SETTING } from "kitsune-database";

const HEARTBEAT_INTERVAL_MS = 5000;

/**
 * Background task: every 5 seconds stamps the worker_heartbeat setting in
 * the settings table, marking the worker as alive (active) and recording
 * the moment of the beat (timestamp).
 *
 * Returns a stop handle that halts the beats and marks the worker inactive
 * (active=false + final timestamp), so a shut-down worker stops claiming
 * liveness.
 */
export async function startHeartbeat(): Promise<() => void> {
	const beat = async () => {
		const beatAt = new Date();

		try {
			const updated = await updateSetting(WORKER_HEARTBEAT_SETTING, {
				active: true,
				timestamp: beatAt,
			});

			if (!updated) {
				console.warn(
					`[kitsune-worker:heartbeat] setting "${WORKER_HEARTBEAT_SETTING}" not found; run drizzle-kit migrate to create/seed the settings table`,
				);
				return;
			}

			console.log(`[kitsune-worker:heartbeat] beat at ${beatAt.toISOString()}`);
		} catch (error) {
			console.error("[kitsune-worker:heartbeat] failed to update heartbeat", error);
		}
	};

	const interval = setInterval(beat, HEARTBEAT_INTERVAL_MS);

	return async () => {
		clearInterval(interval);

		const stoppedAt = new Date();

		try {
			const updated = await updateSetting(WORKER_HEARTBEAT_SETTING, {
				active: false,
				timestamp: stoppedAt,
			});

			if (updated) {
				console.log(
					`[kitsune-worker:heartbeat] marked inactive at ${stoppedAt.toISOString()}`,
				);
			}
		} catch (error) {
			console.error(
				"[kitsune-worker:heartbeat] failed to mark heartbeat inactive",
				error,
			);
		}
	};
}
