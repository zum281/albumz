import { getSettingByNameQueryOptions } from "@/db/settings";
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

  // TODO: validate with zod and update types
  const musicPath = (JSON.parse(musicPaths.value) as string[])[0];

  return formatted ? normalizeHome(musicPath, home) : musicPath;
};
