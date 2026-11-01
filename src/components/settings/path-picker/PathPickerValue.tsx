import { getSettingByNameQueryOptions } from "@/db/settings";
import { normalizeHome } from "@/utils/path";
import { queryOptions, useSuspenseQueries } from "@tanstack/react-query";
import { homeDir } from "@tauri-apps/api/path";
import type { FC } from "react";

const homeDirQueryOptions = queryOptions({
  queryKey: ["home-dir"],
  queryFn: homeDir,
  staleTime: Infinity,
});
export const PathPickerValue: FC = () => {
  const [{ data: musicPaths }, { data: home }] = useSuspenseQueries({
    queries: [getSettingByNameQueryOptions("music_paths"), homeDirQueryOptions],
  });

  // TODO: validate with zod and update types
  const musicPath = normalizeHome(
    (JSON.parse(musicPaths.value) as string[])[0],
    home,
  );

  return (
    <span className="font-mono text-sm text-muted-foreground">{musicPath}</span>
  );
};
