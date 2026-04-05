"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  LEVEL_1,
  LEVEL_2,
  type LevelDef,
  parseLevel,
  canWalk,
} from "@/lib/game-levels";

const SWIPE_MIN = 44;

const STORY_TEXT: Record<string, string> = {
  "1-2-2": "The city remembers what we forgot.",
  "2-2-3": "Static on the line — was that your voice?",
  "2-4-2": "Every tower is a letter to someone who will never read it.",
};

type Props = {
  level: 1 | 2;
  onChapterClear: (cleared: 1 | 2) => void;
};

export function GameField({ level, onChapterClear }: Props) {
  const def: LevelDef = level === 1 ? LEVEL_1 : LEVEL_2;
  const parsed = useMemo(() => parseLevel(def), [def]);

  const [player, setPlayer] = useState(parsed.start);
  const [collected, setCollected] = useState<Set<string>>(() => new Set());
  const [banner, setBanner] = useState<string | null>(null);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    const p = parseLevel(def);
    setPlayer(p.start);
    setCollected(new Set());
    setBanner(null);
    setCleared(false);
  }, [def]);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const showBanner = useCallback((msg: string) => {
    setBanner(msg);
    window.setTimeout(() => setBanner(null), 4200);
  }, []);

  const tryMove = useCallback(
    (dx: number, dy: number) => {
      if (cleared) return;
      const nx = player.x + dx;
      const ny = player.y + dy;
      if (nx < 0 || ny < 0 || nx >= parsed.width || ny >= parsed.height) {
        return;
      }
      const cell = parsed.grid[ny]![nx]!;
      if (!canWalk(cell)) return;

      const key = `${nx},${ny}`;

      if (cell === "exit") {
        if (collected.size < parsed.def.storiesRequired) {
          showBanner("Find a memory fragment first. The exit will wait.");
          return;
        }
        setPlayer({ x: nx, y: ny });
        setCleared(true);
        onChapterClear(level);
        showBanner(
          level === 1
            ? "The beacon opens. Chapter II unlocks."
            : "End of signal. There is only the walk.",
        );
        return;
      }

      if (cell === "story" && !collected.has(key)) {
        setCollected((c) => new Set(c).add(key));
        const line =
          STORY_TEXT[`${level}-${ny}-${nx}`] ?? "A fragment hums and fades.";
        showBanner(line);
      }

      setPlayer({ x: nx, y: ny });
    },
    [
      cleared,
      collected,
      level,
      onChapterClear,
      parsed.def.storiesRequired,
      parsed.grid,
      parsed.height,
      parsed.width,
      player.x,
      player.y,
      showBanner,
    ],
  );

  const onPointerDown = (e: React.PointerEvent) => {
    touchStart.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || cleared) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN && Math.abs(dy) < SWIPE_MIN) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      tryMove(dx > 0 ? 1 : -1, 0);
    } else {
      tryMove(0, dy > 0 ? 1 : -1);
    }
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <h2 className="text-center text-lg font-semibold text-cyan-200/95 md:text-xl">
        {parsed.def.title}
      </h2>
      <p className="text-center text-xs text-zinc-400">
        Swipe anywhere on the field to walk. Collect glowing memories before the
        exit.
      </p>

      <div
        className="relative w-full touch-none select-none rounded-2xl border-2 border-cyan-500/40 bg-black/50 p-3 shadow-[0_0_40px_rgba(6,182,212,0.15)]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        style={{
          touchAction: "none",
        }}
      >
        <div
          className="grid gap-1"
          style={{
            gridTemplateColumns: `repeat(${parsed.width}, minmax(0, 1fr))`,
          }}
        >
          {parsed.grid.map((row, y) =>
            row.map((cell, x) => {
              const here = player.x === x && player.y === y;
              const key = `${x},${y}`;
              const storyDone = cell === "story" && collected.has(key);
              let label = "";
              if (here) label = "◆";
              else if (cell === "wall") label = "";
              else if (cell === "exit") label = "◎";
              else if (cell === "story" && !storyDone) label = "✧";
              else if (cell === "story" && storyDone) label = "·";

              const isWall = cell === "wall";
              const isExit = cell === "exit";
              const isStory = cell === "story" && !storyDone;

              return (
                <div
                  key={`${x}-${y}`}
                  className={[
                    "flex aspect-square min-h-[44px] items-center justify-center rounded-md text-lg font-bold",
                    isWall
                      ? "bg-zinc-900/90"
                      : "bg-zinc-950/80",
                    here
                      ? "neon-cell-player text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.55)]"
                      : "",
                    isExit && !here
                      ? "neon-cell-exit text-fuchsia-300"
                      : "",
                    isStory && !here
                      ? "neon-cell-story text-amber-200"
                      : "",
                  ].join(" ")}
                >
                  {!isWall ? label : null}
                </div>
              );
            }),
          )}
        </div>
      </div>

      <div className="min-h-[3rem] text-center text-sm text-fuchsia-200/90">
        {banner}
      </div>

      <p className="text-xs text-zinc-500">
        Memories collected: {collected.size} / {parsed.def.storiesRequired}
      </p>
    </div>
  );
}
