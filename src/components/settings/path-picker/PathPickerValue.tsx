import { Button } from "@/components/ui/button/button";
import { useMusicPath } from "@/hooks/useMusicPath";
import { useUpdateMusicPath } from "@/hooks/useUpdateMusicPath";
import { formatZodError } from "@/utils/zod";
import type { FC } from "react";

export const PathPickerValue: FC = () => {
  const musicPath = useMusicPath(true);
  const updateMutation = useUpdateMusicPath();

  const handleChangeMusicPath = () => {
    updateMutation.mutate();
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <Button
        onClick={handleChangeMusicPath}
        variant="ghost"
        className="font-mono text-sm text-muted-foreground"
      >
        {musicPath}
      </Button>
      {updateMutation.isError && (
        <p className="text-sm whitespace-pre-line text-destructive">
          {formatZodError(updateMutation.error)}
        </p>
      )}
    </div>
  );
};
