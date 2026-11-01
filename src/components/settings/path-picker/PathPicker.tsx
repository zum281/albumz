import type { FC } from "react";
import { SettingsCard } from "../helpers/SettingsCard";
import { PathPickerValue } from "./PathPickerValue";

export const PathPicker: FC = () => {
  return (
    <SettingsCard title="Music Folder" description="Scanned on demand.">
      <PathPickerValue />
    </SettingsCard>
  );
};
