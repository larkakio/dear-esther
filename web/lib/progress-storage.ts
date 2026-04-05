const KEY = "neon-drift-progress";

export type GameProgress = {
  /** Highest level unlocked (1 or 2). */
  unlockedLevel: 1 | 2;
  level1Completed: boolean;
};

const defaultProgress: GameProgress = {
  unlockedLevel: 1,
  level1Completed: false,
};

export function loadProgress(): GameProgress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw) as Partial<GameProgress>;
    return {
      unlockedLevel:
        parsed.unlockedLevel === 2 ? 2 : 1,
      level1Completed: Boolean(parsed.level1Completed),
    };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(p: GameProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function completeLevel1(): GameProgress {
  const next: GameProgress = {
    unlockedLevel: 2,
    level1Completed: true,
  };
  saveProgress(next);
  return next;
}
