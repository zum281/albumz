import type { QueryResult } from "@tauri-apps/plugin-sql";
import { getDb } from "./db";
import { sql } from "./sql";
export const initializeDBSettings = async (
  defaultMusicPath: string,
): Promise<QueryResult> => {
  const db = await getDb();
  const query = sql`
        INSERT OR IGNORE INTO settings (name, value)
        VALUES ($1, $2)
      `;

  return db.execute(query, ["music_paths", JSON.stringify([defaultMusicPath])]);
};
