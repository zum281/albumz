import { getSettingByName, initializeDBSettings } from "@/db/settings";
import { invoke } from "@tauri-apps/api/core";
import { audioDir } from "@tauri-apps/api/path";

export const initializeSettings = async () => {
  const defaultMusicPath = await audioDir();
  await initializeDBSettings(defaultMusicPath);

  const setting = await getSettingByName("music_paths");
  const [musicPath] = JSON.parse(setting.value) as string[];
  await invoke("allow_music_path", { path: musicPath });
};
