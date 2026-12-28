import { auth } from "@@/utils/auth"
import { getAllLibraries, type Library } from "kitsune-database"

export default defineEventHandler(async (event) => {
  const session: Awaited<ReturnType<typeof auth.api.getSession>> = 
    await auth.api.getSession({
      headers: toWebRequest(event)?.headers
    })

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

  const librariesFound: Library[] = await getAllLibraries()

  return librariesFound;
})