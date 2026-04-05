"use client";

import { base } from "wagmi/chains";
import { useAccount, useSwitchChain } from "wagmi";

export function WrongNetworkBanner() {
  const { isConnected, chainId } = useAccount();
  const { switchChainAsync, isPending } = useSwitchChain();

  if (!isConnected || chainId === base.id || chainId == null) return null;

  return (
    <div
      className="mb-3 rounded-lg border border-amber-500/60 bg-amber-950/40 px-3 py-2 text-center text-sm text-amber-100"
      role="status"
    >
      <span className="neon-text-amber">Wrong network.</span> Daily check-in
      must be signed on Base.{" "}
      <button
        type="button"
        disabled={isPending}
        className="ml-1 underline decoration-cyan-400/80 underline-offset-2 hover:text-cyan-300 disabled:opacity-50"
        onClick={() => switchChainAsync({ chainId: base.id })}
      >
        {isPending ? "Switching…" : "Switch to Base"}
      </button>
    </div>
  );
}
