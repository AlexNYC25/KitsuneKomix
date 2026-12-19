import { index, integer, sqliteTable, uniqueIndex } from "drizzle-orm/sqlite-core";

import { comicsTable } from "./comics.schema";
import { genresTable } from "./genre.schema";

/**
 * Mapping table between comics and genres. One row per (comic, genre) pair.
 */
export const comicsGenresTable = sqliteTable(
  "comic_genres",
  {
    id: integer().primaryKey({ autoIncrement: true }),
    comicId: integer()
      .notNull()
      .references(() => comicsTable.id, { onDelete: "cascade" }),
    genreId: integer()
      .notNull()
      .references(() => genresTable.id, { onDelete: "cascade" }),
  },
  (t) => [
    uniqueIndex("comic_genres_comic_id_genre_id_unique").on(t.comicId, t.genreId),
    index("comic_genres_genre_id_idx").on(t.genreId),
  ],
);
