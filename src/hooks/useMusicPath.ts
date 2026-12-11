import { getSettingByNameQueryOptions } from "@/db/settings";
import { MUSIC_PATHS_VALUE_SCHEMA } from "@/types/settings";
import { normalizeHome } from "@/utils/path";
import { queryOptions, useSuspenseQueries } from "@tanstack/react-query";
import { homeDir } from "@tauri-apps/api/path";

const homeDirQueryOptions = queryOptions({
  queryKey: ["home-dir"],
  queryFn: homeDir,
  staleTime: Infinity,
});
export const useMusicPath = (formatted?: boolean): string => {
  const [{ data: musicPaths }, { data: home }] = useSuspenseQueries({
    queries: [getSettingByNameQueryOptions("music_paths"), homeDirQueryOptions],
  });

  if (!musicPaths) throw new Error("Music folder setting not found");
  const [musicPath] = MUSIC_PATHS_VALUE_SCHEMA.parse(musicPaths.value);

  return formatted ? normalizeHome(musicPath, home) : musicPath;
};
