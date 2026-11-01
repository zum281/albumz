import type { AlbumExisting } from "@/types/album";
import { ScanResultSchema } from "@/types/scan";
import { queryOptions } from "@tanstack/react-query";
import { invoke } from "@tauri-apps/api/core";
export const scanQueryOptions = (
  musicPath: string,
  existingAlbums?: AlbumExisting[],
) =>
  queryOptions({
    queryKey: ["scan", existingAlbums, musicPath],
    queryFn: async () => {
      const res = await invoke("scan_library", {
        existing: existingAlbums,
        musicPath,
      });
      return ScanResultSchema.array().parse(res);
    },
  });
