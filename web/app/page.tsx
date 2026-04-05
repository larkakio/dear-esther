"use client";

import { useEffect, useState } from "react";
import { Orbitron } from "next/font/google";

import { AutoSwitchChain } from "@/components/AutoSwitchChain";
import { DailyCheckIn } from "@/components/DailyCheckIn";
import { GameField } from "@/components/GameField";
import { WalletBar } from "@/components/WalletBar";
import { WrongNetworkBanner } from "@/components/WrongNetworkBanner";
import {
  type GameProgress,
  completeLevel1,
  loadProgress,
} from "@/lib/progress-storage";

const display = Orbitron({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export default function Home() {
  const [progress, setProgress] = useState<GameProgress>({
    unlockedLevel: 1,
    level1Completed: false,
  });
  const [activeLevel, setActiveLevel] = useState<1 | 2>(1);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  function handleChapterClear(cleared: 1 | 2) {
    if (cleared === 1) {
      setProgress(completeLevel1());
      setActiveLevel(2);
    }
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-lg flex-col px-4 pb-10 pt-6">
      <AutoSwitchChain />

      <header className="mb-6 text-center">
        <p className="mb-1 text-[10px] uppercase tracking-[0.35em] text-cyan-500/80">
          Inspired by exploration & walking stories
        </p>
        <h1
          className={`${display.className} text-2xl font-bold tracking-tight text-cyan-100 md:text-3xl`}
        >
          Neon Drift
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          Walk the grid. Swipe to move. Gather memories before the exit wakes.
        </p>
      </header>

      <WrongNetworkBanner />

      <div className="mb-6 flex justify-center">
        <WalletBar />
      </div>

      <nav
        className="mb-4 flex justify-center gap-2"
        aria-label="Chapter selection"
      >
        <button
          type="button"
          onClick={() => setActiveLevel(1)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            activeLevel === 1
              ? "border border-cyan-400/70 bg-cyan-950/50 text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.25)]"
              : "border border-zinc-700/60 bg-black/30 text-zinc-500"
          }`}
        >
          Chapter I
        </button>
        <button
          type="button"
          disabled={progress.unlockedLevel < 2}
          onClick={() => setActiveLevel(2)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40 ${
            activeLevel === 2
              ? "border border-fuchsia-400/70 bg-fuchsia-950/40 text-fuchsia-100 shadow-[0_0_16px_rgba(232,121,249,0.2)]"
              : "border border-zinc-700/60 bg-black/30 text-zinc-400"
          }`}
        >
          Chapter II
          {progress.unlockedLevel < 2 ? " (locked)" : ""}
        </button>
      </nav>

      <GameField level={activeLevel} onChapterClear={handleChapterClear} />

      <footer className="mt-10 space-y-4 border-t border-zinc-800/80 pt-8">
        <DailyCheckIn />
        <p className="text-center text-[11px] text-zinc-600">
          Gas-only check-in on Base mainnet. No tips or ETH sent to the contract.
        </p>
      </footer>
    </main>
  );
}
