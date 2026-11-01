import { Button } from "@/components/ui/button/button";
import { useMusicPath } from "@/hooks/useMusicPath";
import { useUpdateMusicPath } from "@/hooks/useUpdateMusicPath";
import type { FC } from "react";

export const PathPickerValue: FC = () => {
  const musicPath = useMusicPath(true);
  const updateMutation = useUpdateMusicPath();

  const handleChangeMusicPath = () => {
    updateMutation.mutate();
  };

  return (
    <Button
      onClick={handleChangeMusicPath}
      variant="ghost"
      className="font-mono text-sm text-muted-foreground"
    >
      {musicPath}
    </Button>
  );
};
