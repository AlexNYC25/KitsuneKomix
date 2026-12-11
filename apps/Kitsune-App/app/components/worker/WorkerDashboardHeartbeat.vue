<script lang="ts" setup>
/**
 * Shape of the /api/worker/heartbeat JSON payload (the settings row as
 * serialized by Nitro: the timestamp column arrives as an ISO string).
 */
interface HeartbeatResponse {
	name: string;
	active: boolean | null;
	timestamp: string | null;
}

const HEARTBEAT_POLL_INTERVAL_MS = 10_000;
const HEARTBEAT_STALE_AFTER_MS = 1_000;

// Client-side only: the browser sends the better-auth session cookie with
// each request, which the admin-gated endpoint needs.
const {
	data: heartbeat,
	status: fetchStatus,
	error,
	refresh,
} = useFetch<HeartbeatResponse>("/api/worker/heartbeat", {
	server: false,
	lazy: true,
});

// Ticking clock so freshness is re-evaluated between polls: if the worker
// dies right after a beat, the UI flips to offline without waiting for the
// next 10s refresh.
const now = ref(Date.now());

const displayStatus = computed<"checking" | "online" | "offline">(() => {
	if (fetchStatus.value === "idle" || fetchStatus.value === "pending") {
		return "checking";
	}

	if (error.value) {
		return "offline";
	}

	const lastBeat = heartbeat.value?.timestamp;

	if (!lastBeat) {
		return "offline";
	}

	return now.value - new Date(lastBeat).getTime() <= HEARTBEAT_STALE_AFTER_MS
		? "online"
		: "offline";
});

let pollTimer: ReturnType<typeof setInterval> | undefined;
let clockTimer: ReturnType<typeof setInterval> | undefined;

onMounted(() => {
	pollTimer = setInterval(() => void refresh(), HEARTBEAT_POLL_INTERVAL_MS);
	clockTimer = setInterval(() => {
		now.value = Date.now();
	}, 1_000);
});

onBeforeUnmount(() => {
	if (pollTimer) {
		clearInterval(pollTimer);
		pollTimer = undefined;
	}
	if (clockTimer) {
		clearInterval(clockTimer);
		clockTimer = undefined;
	}
});
</script>

<template>
	<div class="card bg-base-100 shadow-sm border-solid border-2 border-blue-500">
		<div class="card-body">
			<h2 class="card-title">Worker Heartbeat</h2>
			<p
				v-if="displayStatus === 'checking'"
				class="text-3xl font-bold animate-pulse"
			>
				checking status
			</p>
			<p v-else-if="displayStatus === 'online'" class="text-3xl font-bold text-success">
				online
			</p>
			<p v-else class="text-3xl font-bold text-error">offline</p>
		</div>
	</div>
</template>
