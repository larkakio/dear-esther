"use client";

import { useState } from "react";
import { useAccount, useConnect, useDisconnect, useConnectors } from "wagmi";

export function WalletBar() {
  const { address, isConnected, isConnecting } = useAccount();
  const { connectAsync, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const connectors = useConnectors();
  const [open, setOpen] = useState(false);

  if (isConnected && address) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="font-mono text-xs text-cyan-200/90 sm:text-sm">
          {address.slice(0, 6)}…{address.slice(-4)}
        </span>
        <button
          type="button"
          onClick={() => disconnect()}
          className="rounded-lg border border-fuchsia-500/50 bg-black/40 px-3 py-1.5 text-sm text-fuchsia-200 transition hover:bg-fuchsia-950/50"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center gap-2">
      <button
        type="button"
        disabled={isConnecting || isPending}
        onClick={() => setOpen((o) => !o)}
        className="rounded-xl border-2 border-cyan-400/70 bg-cyan-950/30 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.35)] transition hover:bg-cyan-900/40 disabled:opacity-50"
      >
        {isConnecting || isPending ? "Connecting…" : "Connect wallet"}
      </button>
      {open && (
        <div className="absolute top-full z-20 mt-2 flex min-w-[220px] flex-col gap-1 rounded-xl border border-cyan-500/40 bg-zinc-950/95 p-2 shadow-xl backdrop-blur-md">
          {connectors.map((c) => (
            <button
              key={c.id}
              type="button"
              className="rounded-lg px-3 py-2 text-left text-sm text-zinc-200 hover:bg-cyan-950/80"
              onClick={async () => {
                await connectAsync({ connector: c });
                setOpen(false);
              }}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
