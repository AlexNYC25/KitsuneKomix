import { auth } from "@@/utils/auth";

export default defineEventHandler(async (event) => {
  const session: Awaited<ReturnType<typeof auth.api.getSession>> =
    await auth.api.getSession({
      headers: toWebRequest(event)?.headers,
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

  // TODO: Add actual logic for this call
  const directories = null;

  return directories;
})