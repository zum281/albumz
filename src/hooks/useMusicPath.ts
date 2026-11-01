import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { audioDir } from "@tauri-apps/api/path";
import { open } from "@tauri-apps/plugin-dialog";

const musicQueryOptions = queryOptions({
  queryKey: ["music-path"],
  queryFn: () => open({ directory: true }),
});

const audioDirQueryOptions = queryOptions({
  queryKey: ["audio-dir"],
  queryFn: () => audioDir(),
});
export const useMusicPath = (): string => {
  const { data: musicPath } = useSuspenseQuery(musicQueryOptions);
  const { data: audioDir } = useSuspenseQuery(audioDirQueryOptions);

  return musicPath ?? audioDir;
};
