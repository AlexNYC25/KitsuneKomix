import { startHeartbeat } from "../tasks/heartbeat";
import { startIngestion } from "../tasks/ingestion";

console.log("[kitsune-worker] starting background tasks");

// Every background task the worker is expected to run gets started here,
// each scheduling its own work at its own interval and returning its stop
// handle so shutdown can tear them all down cleanly.
const stopHandles: Array<() => void> = [await startHeartbeat(), await startIngestion()];

let shuttingDown = false;

function shutdown(signal: NodeJS.Signals) {
	// A second Ctrl+C during teardown must not double-run the stop handles.
	if (shuttingDown) return;
	shuttingDown = true;

	console.log(`[kitsune-worker] ${signal} received, shutting down`);

	for (const stop of stopHandles) {
		try {
			stop();
		} catch (error) {
			console.error("[kitsune-worker] error while stopping a task", error);
		}
	}

	process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
