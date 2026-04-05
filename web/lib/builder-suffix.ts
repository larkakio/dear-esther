import type { Hex } from "viem";
import { Attribution } from "ox/erc8021";

/**
 * ERC-8021 data suffix for Builder Code attribution on check-in txs.
 * Optional explicit hex override for edge cases (PROMPT.md).
 */
export function getCheckInDataSuffix(): Hex | undefined {
  const hexOverride = process.env.NEXT_PUBLIC_BUILDER_CODE_SUFFIX?.trim();
  if (hexOverride?.startsWith("0x")) {
    return hexOverride as Hex;
  }
  const code = process.env.NEXT_PUBLIC_BUILDER_CODE?.trim();
  if (!code) return undefined;
  return Attribution.toDataSuffix({ codes: [code] }) as Hex;
}
