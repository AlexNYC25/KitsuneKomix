export * from "./auth/account.schema"
export * from "./auth/session.schema"
export * from "./auth/users.schema"
export * from "./auth/verification.schema"

export * from "./libraries/libraries.schema"
export * from "./libraries/librariesAssignments.schema"

export * from "./comics/comics.schema"
export * from "./comics/contents.schema"
export * from "./comics/comicsContents.schema"
export * from "./comics/credits.schema"
export * from "./comics/comicsCredits.schema"
export * from "./comics/genre.schema"
export * from "./comics/comicsGenres.schema"
export * from "./comics/publishers.schema"
export * from "./comics/comicsPublishers.schema"
export * from "./comics/storyArcs.schema"
export * from "./comics/comicsStoryArcs.schema"
export * from "./comics/details.schema"
export * from "./comics/metadataFiles.schema"
export * from "./comics/pages.schema"

export * from "./series/series.schema"
export * from "./series/groups.schema"
export * from "./series/seriesGroups.schema"

export * from "./processing/jobs.schema"

export * from "./settings/settings.schema"

// Declares every relations block (one per table); must be imported for
// db.query relations to exist, and it pulls in every table module above.
export * from "./relations"
