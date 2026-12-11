import { positiveInteger } from "@/utils/zod";
import z from "zod";

export const SETTING_SCHEMA = z.object({
  id: positiveInteger,
  name: z.string().min(1),
  value: z.string().min(1),
  created_at: z.iso.datetime(),
  updated_at: z.iso.datetime(),
});

export const SETTINGS_SCHEMA = z.array(SETTING_SCHEMA);

export type Setting = z.infer<typeof SETTING_SCHEMA>;
export type Settings = z.infer<typeof SETTINGS_SCHEMA>;

export const MUSIC_PATH_SCHEMA = z.string().min(1);

export const MUSIC_PATHS_VALUE_SCHEMA = z
  .string()
  .transform((val, ctx) => {
    try {
      return JSON.parse(val) as unknown;
    } catch {
      ctx.issues.push({ code: "custom", message: "Invalid JSON", input: val });
      return z.NEVER;
    }
  })
  .pipe(z.array(MUSIC_PATH_SCHEMA).nonempty());
