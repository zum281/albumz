import {
  getSettingByName,
  initializeDBSettings,
  updateMusicPath,
} from "@/db/settings";
import { MUSIC_PATHS_VALUE_SCHEMA } from "@/types/settings";
import { invoke } from "@tauri-apps/api/core";
import { audioDir } from "@tauri-apps/api/path";

export const initializeSettings = async () => {
  const defaultMusicPath = await audioDir();
  await initializeDBSettings(defaultMusicPath);

  const setting = await getSettingByName("music_paths");
  const parsed = MUSIC_PATHS_VALUE_SCHEMA.safeParse(setting?.value);

  if (!parsed.success) await updateMusicPath(defaultMusicPath);

  const [musicPath] = parsed.success ? parsed.data : [defaultMusicPath];
  await invoke("allow_music_path", { path: musicPath });
};
