import { getSettingByNameQueryOptions, updateMusicPath } from "@/db/settings";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { invoke } from "@tauri-apps/api/core";
import { open } from "@tauri-apps/plugin-dialog";

export const useUpdateMusicPath = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const path = await open({ directory: true });
      if (!path) return null;
      await invoke("allow_music_path", { path });
      await updateMusicPath(path);
      return path;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: getSettingByNameQueryOptions("music_paths").queryKey,
      });
    },
  });
};
