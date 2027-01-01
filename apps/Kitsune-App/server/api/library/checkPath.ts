import { auth } from "@@/utils/auth";
import path from "node:path";
import { type NodeEnvConfig, parseNodeEnv } from "kitsune-config";
import { z } from "zod";
import { listDirectories } from "../../utils/fs";
import { isSameOrSubdirectory } from "../../utils/pathConficts";

const querySchema = z.object({
	path: z.string().trim().optional(),
});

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

	const config: NodeEnvConfig = parseNodeEnv();
	// Hard ceiling for every listing; normalized the same way as requests.
	const comicsRoot = path.resolve(config.COMICS_DIRECTORY);

	// `?path=` is optional; absent/blank falls back to the configured root.
	const { path: selectedPath } = await getValidatedQuery(
		event,
		querySchema.parse,
	);

	// resolve() normalizes `..`/duplicates and makes relative paths explicit,
	// so the response echoes the exact absolute directory that was listed.
	const directoryToSearchIn = path.resolve(selectedPath || comicsRoot);

	// path.relative() containment (not startsWith) so sibling prefixes like
	// "<root>_evil" can't slip through; equal-to-root is allowed.
	if (!isSameOrSubdirectory(comicsRoot, directoryToSearchIn)) {
		throw createError({
			statusCode: 403,
			message: "Navigation is limited to the comics directory",
		});
	}

	let directories: string[];
	try {
		directories = await listDirectories(directoryToSearchIn);
	} catch (error) {
		throw toListDirectoriesError(error, directoryToSearchIn);
	}

	directories.sort((a, b) =>
		a.localeCompare(b, undefined, { sensitivity: "base", numeric: true }),
	);

	// `parent` lets the UI walk upward without guessing string prefixes;
	// `root` is the configured ceiling so the UI can disable going higher.
	return {
		path: directoryToSearchIn,
		parent: path.dirname(directoryToSearchIn),
		root: comicsRoot,
		directories,
	};
});

/** Maps filesystem failures onto meaningful HTTP statuses instead of 500s. */
function toListDirectoriesError(error: unknown, directory: string) {
	const code = (error as NodeJS.ErrnoException | undefined)?.code;

	if (code === "ENOENT") {
		return createError({
			statusCode: 404,
			message: `Directory not found: ${directory}`,
		});
	}
	if (code === "ENOTDIR") {
		return createError({
			statusCode: 400,
			message: `Not a directory: ${directory}`,
		});
	}
	if (code === "EACCES" || code === "EPERM") {
		return createError({
			statusCode: 403,
			message: `Permission denied reading: ${directory}`,
		});
	}

	// e.g. a path containing a null byte rejects with a TypeError.
	if (error instanceof TypeError) {
		return createError({
			statusCode: 400,
			message: `Invalid path: ${directory}`,
		});
	}

	return createError({
		statusCode: 500,
		message: `Could not list directories in: ${directory}`,
		cause: error,
	});
}
