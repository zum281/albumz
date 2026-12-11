import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { convertFileSrc } from "@tauri-apps/api/core";
import { appDataDir, join, sep } from "@tauri-apps/api/path";

const coversDirQueryOptions = queryOptions({
  queryKey: ["covers-dir"],
  queryFn: async () => join(await appDataDir(), "covers"),
  staleTime: Infinity,
});

export const useCoverSrc = () => {
  const { data: coversDir } = useSuspenseQuery(coversDirQueryOptions);

  return (filename: string): string =>
    convertFileSrc(`${coversDir}${sep()}${filename}`);
};
