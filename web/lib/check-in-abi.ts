export const checkInAbi = [
  {
    inputs: [],
    name: "checkIn",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: "user", type: "address" },
      { indexed: true, name: "day", type: "uint256" },
      { indexed: false, name: "streak", type: "uint256" },
    ],
    name: "CheckedIn",
    type: "event",
  },
  {
    inputs: [{ name: "", type: "address" }],
    name: "lastCheckInDay",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "", type: "address" }],
    name: "streak",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const;
