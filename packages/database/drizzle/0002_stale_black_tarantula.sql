CREATE TABLE `libraries` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`path` text NOT NULL,
	`enabled` integer DEFAULT true
);
--> statement-breakpoint
CREATE TABLE `libraries_assignments` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`libraryId` integer NOT NULL,
	`userId` integer NOT NULL,
	FOREIGN KEY (`libraryId`) REFERENCES `libraries`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `libraries_assignments_library_id_user_id_unique` ON `libraries_assignments` (`libraryId`,`userId`);--> statement-breakpoint
CREATE INDEX `libraries_assignments_user_id_idx` ON `libraries_assignments` (`userId`);--> statement-breakpoint
CREATE TABLE `contents` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text,
	`description` text,
	`character` integer DEFAULT false,
	`team` integer DEFAULT false,
	`location` integer DEFAULT false
);
--> statement-breakpoint
CREATE TABLE `comic_contents` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`comicId` integer NOT NULL,
	`contentId` integer NOT NULL,
	`mainCharacterOrTeam` integer DEFAULT false NOT NULL,
	FOREIGN KEY (`comicId`) REFERENCES `comics`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`contentId`) REFERENCES `contents`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `comic_contents_comic_id_content_id_unique` ON `comic_contents` (`comicId`,`contentId`);--> statement-breakpoint
CREATE INDEX `comic_contents_content_id_idx` ON `comic_contents` (`contentId`);--> statement-breakpoint
CREATE TABLE `credits` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text,
	`writer` integer DEFAULT false,
	`penciller` integer DEFAULT false,
	`inker` integer DEFAULT false,
	`colorist` integer DEFAULT false,
	`letterer` integer DEFAULT false,
	`coverArtist` integer DEFAULT false,
	`editor` integer DEFAULT false,
	`translator` integer DEFAULT false,
	`otherRole` text
);
--> statement-breakpoint
CREATE TABLE `comic_credits` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`comicId` integer NOT NULL,
	`creditId` integer NOT NULL,
	FOREIGN KEY (`comicId`) REFERENCES `comics`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`creditId`) REFERENCES `credits`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `comic_credits_comic_id_credit_id_unique` ON `comic_credits` (`comicId`,`creditId`);--> statement-breakpoint
CREATE INDEX `comic_credits_credit_id_idx` ON `comic_credits` (`creditId`);--> statement-breakpoint
CREATE TABLE `genres` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text,
	`description` text
);
--> statement-breakpoint
CREATE TABLE `comic_genres` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`comicId` integer NOT NULL,
	`genreId` integer NOT NULL,
	FOREIGN KEY (`comicId`) REFERENCES `comics`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`genreId`) REFERENCES `genres`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `comic_genres_comic_id_genre_id_unique` ON `comic_genres` (`comicId`,`genreId`);--> statement-breakpoint
CREATE INDEX `comic_genres_genre_id_idx` ON `comic_genres` (`genreId`);--> statement-breakpoint
CREATE TABLE `publishers` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text,
	`imprint` integer DEFAULT false NOT NULL,
	`imprintParentId` integer,
	FOREIGN KEY (`imprintParentId`) REFERENCES `publishers`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `publishers_imprint_parent_id_idx` ON `publishers` (`imprintParentId`);--> statement-breakpoint
CREATE TABLE `comic_publishers` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`comicId` integer NOT NULL,
	`publisherId` integer NOT NULL,
	FOREIGN KEY (`comicId`) REFERENCES `comics`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`publisherId`) REFERENCES `publishers`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `comic_publishers_comic_id_publisher_id_unique` ON `comic_publishers` (`comicId`,`publisherId`);--> statement-breakpoint
CREATE INDEX `comic_publishers_publisher_id_idx` ON `comic_publishers` (`publisherId`);--> statement-breakpoint
CREATE TABLE `story_arcs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text,
	`description` text
);
--> statement-breakpoint
CREATE TABLE `comic_story_arcs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`comicId` integer NOT NULL,
	`storyArcId` integer NOT NULL,
	`position` integer,
	FOREIGN KEY (`comicId`) REFERENCES `comics`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`storyArcId`) REFERENCES `story_arcs`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `comic_story_arcs_comic_id_story_arc_id_unique` ON `comic_story_arcs` (`comicId`,`storyArcId`);--> statement-breakpoint
CREATE INDEX `comic_story_arcs_story_arc_id_idx` ON `comic_story_arcs` (`storyArcId`);--> statement-breakpoint
CREATE INDEX `comic_story_arcs_comic_id_position_idx` ON `comic_story_arcs` (`comicId`,`position`);--> statement-breakpoint
CREATE TABLE `comic_details` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`comicId` integer NOT NULL,
	`title` text,
	`series` text,
	`number` text,
	`count` text,
	`volume` text,
	`alternateSeries` text,
	`alternateNumber` text,
	`alternateCount` text,
	`summary` text,
	`notes` text,
	`year` text,
	`month` text,
	`day` text,
	`web` text,
	`pageCount` text,
	`language` text,
	`format` text,
	`blackAndWhite` integer DEFAULT false,
	`manga` integer DEFAULT false,
	`readingDirection` text,
	`ageRating` text,
	`communityRating` text,
	`review` text,
	`scanInfo` text,
	`gtin` text,
	`createdAt` integer,
	`updatedAt` integer,
	FOREIGN KEY (`comicId`) REFERENCES `comics`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `comic_details_comic_id_unique` ON `comic_details` (`comicId`);--> statement-breakpoint
CREATE TABLE `comic_metadata_files` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`filePath` text,
	`createdAt` integer,
	`updatedAt` integer,
	`type` text NOT NULL,
	`comicId` integer NOT NULL,
	FOREIGN KEY (`comicId`) REFERENCES `comics`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `comic_metadata_files_comic_id_idx` ON `comic_metadata_files` (`comicId`);--> statement-breakpoint
CREATE TABLE `pages` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`comicId` integer NOT NULL,
	`pageNumber` integer,
	`imageUrl` text,
	`type` text DEFAULT 'story' NOT NULL,
	`doublePage` integer DEFAULT false,
	`imageSize` integer,
	`imageWidth` integer,
	`imageHeight` integer,
	FOREIGN KEY (`comicId`) REFERENCES `comics`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `pages_comic_id_page_number_idx` ON `pages` (`comicId`,`pageNumber`);--> statement-breakpoint
CREATE TABLE `series` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text,
	`description` text
);
--> statement-breakpoint
CREATE TABLE `groups` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text,
	`description` text
);
--> statement-breakpoint
CREATE TABLE `series_groups` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`seriesId` integer NOT NULL,
	`groupId` integer NOT NULL,
	FOREIGN KEY (`seriesId`) REFERENCES `series`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`groupId`) REFERENCES `groups`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `series_groups_series_id_group_id_unique` ON `series_groups` (`seriesId`,`groupId`);--> statement-breakpoint
CREATE INDEX `series_groups_group_id_idx` ON `series_groups` (`groupId`);--> statement-breakpoint
CREATE TABLE `jobs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`filePath` text,
	`createdAt` integer,
	`updatedAt` integer,
	`status` text DEFAULT 'found' NOT NULL,
	`errorMessage` text,
	`comicId` integer,
	`seriesId` integer,
	`libraryId` integer,
	FOREIGN KEY (`comicId`) REFERENCES `comics`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`seriesId`) REFERENCES `series`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`libraryId`) REFERENCES `libraries`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `jobs_comic_id_idx` ON `jobs` (`comicId`);--> statement-breakpoint
CREATE INDEX `jobs_series_id_idx` ON `jobs` (`seriesId`);--> statement-breakpoint
CREATE INDEX `jobs_library_id_idx` ON `jobs` (`libraryId`);