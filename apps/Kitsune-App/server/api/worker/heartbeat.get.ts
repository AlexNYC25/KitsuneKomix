import { auth } from "@@/utils/auth";
import { getSetting, WORKER_HEARTBEAT_SETTING } from "kitsune-database";
import type { Setting } from "kitsune-database";

/**
 * Admin-only endpoint: returns the worker_heartbeat settings row
 * (active flag + last beat timestamp) maintained by the kitsune-worker.
 *
 * Gates: 401 for unauthenticated requests, 403 for authenticated
 * non-admins.
 */
export default defineEventHandler(async (event) => {
	const session: Awaited<ReturnType<typeof auth.api.getSession>> =
		await auth.api.getSession({
			headers: toWebRequest(event)!.headers,
		});

	if (!session) {
		throw createError({
			statusCode: 401,
			message: "Authentication required",
		});
	}

	if (!session.user.admin) {
		throw createError({
			statusCode: 403,
			message: "Admin access required",
		});
	}

	const heartbeat: Setting | undefined = await getSetting(WORKER_HEARTBEAT_SETTING);

	if (!heartbeat) {
		throw createError({
			statusCode: 404,
			message: `Missing "${WORKER_HEARTBEAT_SETTING}" setting; run drizzle-kit migrate`,
		});
	}

	return heartbeat;
});
