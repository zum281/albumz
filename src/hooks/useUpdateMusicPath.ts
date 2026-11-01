import { getSettingByNameQueryOptions, updateMusicPath } from "@/db/settings";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { open } from "@tauri-apps/plugin-dialog";

export const useUpdateMusicPath = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const path = await open({ directory: true });
      if (!path) return null;
      await updateMusicPath(path);
      return path;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: getSettingByNameQueryOptions("music_paths").queryKey,
      }),
  });
};
