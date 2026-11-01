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
