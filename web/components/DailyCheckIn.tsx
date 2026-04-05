"use client";

import { useState } from "react";
import { base } from "wagmi/chains";
import {
  useAccount,
  useChainId,
  useReadContract,
  useWriteContract,
} from "wagmi";
import { isAddress } from "viem";
import { checkInAbi } from "@/lib/check-in-abi";
import { getCheckInDataSuffix } from "@/lib/builder-suffix";

const ZERO = "0x0000000000000000000000000000000000000000";

export function DailyCheckIn() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const raw = process.env.NEXT_PUBLIC_CHECK_IN_CONTRACT_ADDRESS ?? "";
  const contractAddress = isAddress(raw) ? raw : ZERO;
  const [err, setErr] = useState<string | null>(null);

  const { data: streakOnChain, refetch } = useReadContract({
    address: contractAddress,
    abi: checkInAbi,
    functionName: "streak",
    args: address ? [address] : undefined,
    query: { enabled: Boolean(address && contractAddress !== ZERO) },
  });

  const { writeContractAsync, isPending } = useWriteContract();

  const onBase = chainId === base.id;
  const canSubmit =
    isConnected &&
    onBase &&
    contractAddress !== ZERO &&
    !isPending;

  async function handleCheckIn() {
    setErr(null);
    if (!canSubmit) return;
    const dataSuffix = getCheckInDataSuffix();
    try {
      await writeContractAsync({
        address: contractAddress,
        abi: checkInAbi,
        functionName: "checkIn",
        chainId: base.id,
        dataSuffix,
      });
      await refetch();
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Transaction failed";
      setErr(msg);
    }
  }

  if (contractAddress === ZERO) {
    return (
      <p className="text-center text-xs text-zinc-500">
        Check-in contract not configured (set{" "}
        <span className="font-mono">NEXT_PUBLIC_CHECK_IN_CONTRACT_ADDRESS</span>
        ).
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-950/20 p-4">
      <p className="text-xs uppercase tracking-widest text-violet-300/90">
        Daily on-chain check-in (Base)
      </p>
      {typeof streakOnChain === "bigint" && (
        <p className="text-sm text-zinc-300">
          Current streak:{" "}
          <span className="font-mono text-fuchsia-300">{streakOnChain.toString()}</span>
        </p>
      )}
      <button
        type="button"
        disabled={!canSubmit}
        onClick={() => void handleCheckIn()}
        className="rounded-lg border border-violet-400/60 bg-violet-900/30 px-4 py-2 text-sm font-medium text-violet-100 transition hover:bg-violet-800/40 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {isPending ? "Confirm in wallet…" : "Check in (gas only)"}
      </button>
      {err && (
        <p className="max-w-sm text-center text-xs text-red-400">{err}</p>
      )}
    </div>
  );
}
