import type { FC } from "react";
import { useEffect, useState } from "react";

export const Splash: FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setMessageIndex((i) => (i + 1) % MESSAGES.length);
    }, MESSAGE_INTERVAL_MS);
    return () => {
      clearInterval(id);
    };
  }, []);

  return (
    <div
      aria-busy="true"
      className="flex h-screen items-center justify-center bg-[#171A16]"
    >
      <div className="animate-splash-fade flex flex-col items-center gap-6">
        <svg aria-hidden="true" viewBox="5 14 54 54" className="size-48">
          <g fill="none" strokeWidth="5">
            {ARCS.map(({ d, turns, delay }, i) => (
              <path
                key={d}
                d={d}
                stroke={COLORS[i]}
                style={{ animationDelay: delay }}
                className={`${turns} animate-splash origin-[32px_41px] motion-reduce:animate-none`}
              />
            ))}
          </g>
        </svg>
        <div className="flex flex-col items-center gap-3">
          <p
            aria-hidden="true"
            className="font-display text-4xl leading-none font-bold tracking-[-0.029em] text-[#F2EDE4] uppercase"
          >
            Albumz
          </p>
          <p
            key={messageIndex}
            aria-hidden="true"
            className="animate-splash-message relative font-mono text-sm tracking-wide text-[#ADB3A6] uppercase motion-reduce:animate-none"
          >
            {MESSAGES[messageIndex]}
            {/* Absolute so the dots don't shift the centered text */}
            <span className="absolute top-0 left-full">
              {DOT_DELAYS.map((delay) => (
                <span
                  key={delay}
                  style={{ animationDelay: delay }}
                  className="animate-splash-dot motion-reduce:animate-none"
                >
                  .
                </span>
              ))}
            </span>
          </p>
        </div>
        <p role="status" className="sr-only">
          Loading Albumz
        </p>
      </div>
    </div>
  );
};

const COLORS = ["#3B5B4A", "#7A9C86", "#A8C4B0"] as const;
const ARCS = [
  { d: "M9 41 A23 23 0 0 1 55 41", turns: "[--turns:1]", delay: "160ms" },
  { d: "M16 41 A16 16 0 0 1 48 41", turns: "[--turns:2]", delay: "80ms" },
  { d: "M23 41 A9 9 0 0 1 41 41", turns: "[--turns:3]", delay: "0ms" },
] as const;

const MESSAGES = [
  "Starting app",
  "Initializing settings",
  "Petting my cat",
  "One sec I'm making tea'",
  "Just one more second I swear",
] as const;

const MESSAGE_INTERVAL_MS = 2000;
const DOT_DELAYS = ["0ms", "200ms", "400ms"] as const;
