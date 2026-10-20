import { audio } from "@/context/player/audio";
import { useAudioTime } from "@/hooks/useAudioTime";
import type { FC } from "react";

import { Slider } from "@/components/ui/slider";
import { useHotkey } from "@tanstack/react-hotkeys";
export const PlayerProgress: FC<PlayerProgressProps> = ({ duration }) => {
  const elapsed = useAudioTime();
  const progressValue = duration > 0 ? (elapsed / duration) * 100 : 0;

  const seekBy = (seconds: number) => {
    audio.currentTime = Math.min(
      duration,
      Math.max(0, audio.currentTime + seconds),
    );
  };

  const handleSeekPlusFive = () => {
    seekBy(5);
  };
  const handleSeekMinusFive = () => {
    seekBy(-5);
  };

  useHotkey("ArrowRight", handleSeekPlusFive);
  useHotkey("ArrowLeft", handleSeekMinusFive);

  const handleProgressChange = (value: number | readonly number[]) => {
    if (Array.isArray(value)) {
      audio.currentTime = (value[0] / 100) * duration;
      return;
    }
    if (typeof value === "number") {
      audio.currentTime = (value / 100) * duration;
    }
  };

  return (
    <Slider
      aria-label="Progress"
      className="**:data-[slot=slider-thumb]:size-5 **:data-[slot=slider-track]:h-4!"
      value={[progressValue]}
      onValueChange={handleProgressChange}
    />
  );
};

type PlayerProgressProps = { duration: number };
