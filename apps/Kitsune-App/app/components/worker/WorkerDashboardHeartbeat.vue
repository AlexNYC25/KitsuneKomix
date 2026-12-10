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

// Client-side only: the browser sends the better-auth session cookie with
// each request, which the admin-gated endpoint needs.
const { data: heartbeat, error, refresh } = useFetch<HeartbeatResponse>(
	"/api/worker/heartbeat",
	{
		server: false,
		lazy: true,
	},
);

let pollTimer: ReturnType<typeof setInterval> | undefined;

onMounted(() => {
	pollTimer = setInterval(() => void refresh(), HEARTBEAT_POLL_INTERVAL_MS);
});

onBeforeUnmount(() => {
	if (pollTimer) {
		clearInterval(pollTimer);
		pollTimer = undefined;
	}
});
</script>

<template>
</template>
 