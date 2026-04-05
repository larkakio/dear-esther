"use client";

import { useEffect, useRef } from "react";
import { base } from "wagmi/chains";
import { useAccount, useSwitchChain } from "wagmi";

/** Prefer Base for check-in; attempt a single automatic switch when on another chain. */
export function AutoSwitchChain() {
  const { isConnected, chainId } = useAccount();
  const { switchChainAsync, isPending } = useSwitchChain();
  const tried = useRef(false);

  useEffect(() => {
    if (!isConnected || chainId == null) return;
    if (chainId === base.id) {
      tried.current = false;
      return;
    }
    if (tried.current || isPending) return;
    tried.current = true;
    switchChainAsync({ chainId: base.id }).catch(() => {
      tried.current = false;
    });
  }, [isConnected, chainId, isPending, switchChainAsync]);

  return null;
}
