CREATE TABLE `settings` (
	`name` text PRIMARY KEY NOT NULL,
	`active` integer,
	`timestamp` integer
);
--> statement-breakpoint
-- Seed: worker heartbeat setting (active/timestamp start NULL until the worker app claims it)
INSERT INTO `settings` (`name`, `active`, `timestamp`) VALUES ('worker_heartbeat', NULL, NULL) ON CONFLICT (`name`) DO NOTHING;
