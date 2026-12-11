import type { Setting } from "@/types/settings";
import { MUSIC_PATH_SCHEMA, SETTINGS_SCHEMA } from "@/types/settings";
import { queryOptions } from "@tanstack/react-query";
import type { QueryResult } from "@tauri-apps/plugin-sql";
import { getDb } from "./db";
import { sql } from "./sql";

export const getSettingByNameQueryOptions = (name: string) => {
  return queryOptions({
    queryKey: ["settings", name],
    queryFn: () => getSettingByName(name),
  });
};

export const getSettingByName = async (
  name: string,
): Promise<Setting | null> => {
  const db = await getDb();
  const query = sql`
      SELECT *
      FROM settings
      WHERE name = $1
      `;

  const rows = await db.select(query, [name]);
  return SETTINGS_SCHEMA.parse(rows)[0] ?? null;
};

export const initializeDBSettings = async (
  defaultMusicPath: string,
): Promise<QueryResult> => {
  MUSIC_PATH_SCHEMA.parse(defaultMusicPath);
  const db = await getDb();
  const query = sql`
        INSERT OR IGNORE INTO settings (name, value)
        VALUES ($1, $2)
      `;

  return db.execute(query, ["music_paths", JSON.stringify([defaultMusicPath])]);
};

export const updateMusicPath = async (path: string): Promise<QueryResult> => {
  MUSIC_PATH_SCHEMA.parse(path);
  const db = await getDb();
  const query = sql`
        UPDATE settings
        SET value = $1
        WHERE name = 'music_paths'
      `;
  return db.execute(query, [JSON.stringify([path])]);
};
