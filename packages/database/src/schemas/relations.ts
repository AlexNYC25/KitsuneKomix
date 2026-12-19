import { relations } from "drizzle-orm";

import { accountTable } from "./auth/account.schema";
import { sessionTable } from "./auth/session.schema";
import { userTable } from "./auth/users.schema";
import { librariesAssignmentsTable } from "./libraries/librariesAssignments.schema";
import { librariesTable } from "./libraries/libraries.schema";
import { comicContentsTable } from "./comics/comicsContents.schema";
import { comicCreditsTable } from "./comics/comicsCredits.schema";
import { comicsGenresTable } from "./comics/comicsGenres.schema";
import { comicPublishersTable } from "./comics/comicsPublishers.schema";
import { comicsStoryArcsTable } from "./comics/comicsStoryArcs.schema";
import { comicsTable } from "./comics/comics.schema";
import { comicDetailsTable } from "./comics/details.schema";
import { comicMetadataFilesTable } from "./comics/metadataFiles.schema";
import { contentsTable } from "./comics/contents.schema";
import { creditsTable } from "./comics/credits.schema";
import { genresTable } from "./comics/genre.schema";
import { pagesTable } from "./comics/pages.schema";
import { publishersTable } from "./comics/publishers.schema";
import { storyArcsTable } from "./comics/storyArcs.schema";
import { jobsTable } from "./processing/jobs.schema";
import { groupsTable } from "./series/groups.schema";
import { seriesGroupsTable } from "./series/seriesGroups.schema";
import { seriesTable } from "./series/series.schema";

/**
 * Every relation lives here, one block per table.
 *
 * drizzle-orm 0.45 (Relational Queries v1) merges several `relations()` blocks
 * for the same table at runtime, but the type-level relation map only keeps the
 * last one - so a table declared twice silently loses its relational query
 * types. Keeping a single block per table avoids that. These closures also
 * import the table modules, which breaks the users <-> session/account import
 * cycle the schema files used to have.
 */

/** Comics and everything hanging off a comic. */
export const comicsRelations = relations(comicsTable, ({ one, many }) => ({
  comicContents: many(comicContentsTable),
  comicGenres: many(comicsGenresTable),
  comicPublishers: many(comicPublishersTable),
  comicCredits: many(comicCreditsTable),
  comicStoryArcs: many(comicsStoryArcsTable),
  // 1:1 - comic_details.comicId is unique, so this is a single row, not an array.
  details: one(comicDetailsTable),
  // A comic may ship several metadata files, so this one stays a many.
  metadataFiles: many(comicMetadataFilesTable),
  pages: many(pagesTable),
  jobs: many(jobsTable),
}));

/** Mapping table: comic_contents -> its two parents. */
export const comicContentsRelations = relations(comicContentsTable, ({ one }) => ({
  comic: one(comicsTable, {
    fields: [comicContentsTable.comicId],
    references: [comicsTable.id],
  }),
  content: one(contentsTable, {
    fields: [comicContentsTable.contentId],
    references: [contentsTable.id],
  }),
}));

export const contentsRelations = relations(contentsTable, ({ many }) => ({
  comicContents: many(comicContentsTable),
}));

/** Mapping table: comic_genres -> its two parents. */
export const comicsGenresRelations = relations(comicsGenresTable, ({ one }) => ({
  comic: one(comicsTable, {
    fields: [comicsGenresTable.comicId],
    references: [comicsTable.id],
  }),
  genre: one(genresTable, {
    fields: [comicsGenresTable.genreId],
    references: [genresTable.id],
  }),
}));

export const genresRelations = relations(genresTable, ({ many }) => ({
  comicGenres: many(comicsGenresTable),
}));

/**
 * Publishers, including the imprint -> parent self relation. The relationName
 * disambiguates that pair from any other publishers-to-publishers relation.
 */
export const publishersRelations = relations(publishersTable, ({ one, many }) => ({
  imprintParent: one(publishersTable, {
    fields: [publishersTable.imprintParentId],
    references: [publishersTable.id],
    relationName: "publisherImprints",
  }),
  imprints: many(publishersTable, { relationName: "publisherImprints" }),
  comicPublishers: many(comicPublishersTable),
}));

/** Mapping table: comic_publishers -> its two parents. */
export const comicPublishersRelations = relations(comicPublishersTable, ({ one }) => ({
  comic: one(comicsTable, {
    fields: [comicPublishersTable.comicId],
    references: [comicsTable.id],
  }),
  publisher: one(publishersTable, {
    fields: [comicPublishersTable.publisherId],
    references: [publishersTable.id],
  }),
}));

/** Mapping table: comic_credits -> its two parents. */
export const comicCreditsRelations = relations(comicCreditsTable, ({ one }) => ({
  comic: one(comicsTable, {
    fields: [comicCreditsTable.comicId],
    references: [comicsTable.id],
  }),
  credit: one(creditsTable, {
    fields: [comicCreditsTable.creditId],
    references: [creditsTable.id],
  }),
}));

export const creditsRelations = relations(creditsTable, ({ many }) => ({
  comicCredits: many(comicCreditsTable),
}));

/** Mapping table: comic_story_arcs -> its two parents. */
export const comicsStoryArcsRelations = relations(comicsStoryArcsTable, ({ one }) => ({
  comic: one(comicsTable, {
    fields: [comicsStoryArcsTable.comicId],
    references: [comicsTable.id],
  }),
  storyArc: one(storyArcsTable, {
    fields: [comicsStoryArcsTable.storyArcId],
    references: [storyArcsTable.id],
  }),
}));

export const storyArcsRelations = relations(storyArcsTable, ({ many }) => ({
  comicStoryArcs: many(comicsStoryArcsTable),
}));

/** Comic details (1:1 with comic). */
export const comicDetailsRelations = relations(comicDetailsTable, ({ one }) => ({
  comic: one(comicsTable, {
    fields: [comicDetailsTable.comicId],
    references: [comicsTable.id],
  }),
}));

export const comicMetadataFilesRelations = relations(comicMetadataFilesTable, ({ one }) => ({
  comic: one(comicsTable, {
    fields: [comicMetadataFilesTable.comicId],
    references: [comicsTable.id],
  }),
}));

export const pagesRelations = relations(pagesTable, ({ one }) => ({
  comic: one(comicsTable, {
    fields: [pagesTable.comicId],
    references: [comicsTable.id],
  }),
}));

/** Mapping table: series_groups -> its two parents. */
export const seriesGroupsRelations = relations(seriesGroupsTable, ({ one }) => ({
  series: one(seriesTable, {
    fields: [seriesGroupsTable.seriesId],
    references: [seriesTable.id],
  }),
  group: one(groupsTable, {
    fields: [seriesGroupsTable.groupId],
    references: [groupsTable.id],
  }),
}));

export const seriesRelations = relations(seriesTable, ({ many }) => ({
  seriesGroups: many(seriesGroupsTable),
  jobs: many(jobsTable),
}));

export const groupsRelations = relations(groupsTable, ({ many }) => ({
  seriesGroups: many(seriesGroupsTable),
}));

/** Mapping table: libraries_assignments -> its two parents. */
export const librariesAssignmentsRelations = relations(librariesAssignmentsTable, ({ one }) => ({
  library: one(librariesTable, {
    fields: [librariesAssignmentsTable.libraryId],
    references: [librariesTable.id],
  }),
  user: one(userTable, {
    fields: [librariesAssignmentsTable.userId],
    references: [userTable.id],
  }),
}));

export const librariesRelations = relations(librariesTable, ({ many }) => ({
  librariesAssignments: many(librariesAssignmentsTable),
  jobs: many(jobsTable),
}));

export const userRelations = relations(userTable, ({ many }) => ({
  sessions: many(sessionTable),
  accounts: many(accountTable),
  librariesAssignments: many(librariesAssignmentsTable),
}));

export const sessionRelations = relations(sessionTable, ({ one }) => ({
  user: one(userTable, {
    fields: [sessionTable.userId],
    references: [userTable.id],
  }),
}));

export const accountRelations = relations(accountTable, ({ one }) => ({
  user: one(userTable, {
    fields: [accountTable.userId],
    references: [userTable.id],
  }),
}));

/** Processing jobs -> whatever they have been linked to so far. */
export const jobsRelations = relations(jobsTable, ({ one }) => ({
  comic: one(comicsTable, {
    fields: [jobsTable.comicId],
    references: [comicsTable.id],
  }),
  series: one(seriesTable, {
    fields: [jobsTable.seriesId],
    references: [seriesTable.id],
  }),
  library: one(librariesTable, {
    fields: [jobsTable.libraryId],
    references: [librariesTable.id],
  }),
}));
