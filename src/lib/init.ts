import { initializeDBSettings } from "@/db/settings";
import { audioDir } from "@tauri-apps/api/path";

export const initializeSettings = async () => {
  const defaultMusicPath = await audioDir();
  await initializeDBSettings(defaultMusicPath);
};
