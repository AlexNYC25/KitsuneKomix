import { getAdminUsers } from "kitsune-database";

/**
 * Tells the client whether an admin account already exists, so the
 * login page can decide between the registration and login forms.
 */
export default defineEventHandler(async () => {
	const adminUsers = await getAdminUsers();

	return { hasAdmin: adminUsers && adminUsers.length > 0 };
});
