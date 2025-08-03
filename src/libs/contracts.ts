import {
  useReadContract,
  useReadContracts,
  useWriteContract,
  useWaitForTransactionReceipt,
  useAccount,
  useBalance
} from 'wagmi';
import { parseEther, formatEther, Address } from 'viem';

// Contract Addresses
export const CONTRACTS = {
  PVP_MATCH: {
    MOCK_USDC: '0xecB93f03515DE67EA43272797Ea8eDa059985894' as Address,
    COMPETITION: '0x480C88eec29a254ec543BdB66C1736AaCDEf30C5' as Address,
  },
  MULTIPLE_COMPETITION: {
    MOCK_USDC: '0x900bB95Ad371178EF48759E0305BECF649ecE553' as Address,
    COMPETITION: '0xb96f95a813dA56A6cD2c6e740397936431399ad9' as Address,
  }
} as const;

// ABIs
const MOCK_USDC_ABI = [
  {
    "inputs": [],
    "name": "name",
    "outputs": [{"internalType": "string", "name": "", "type": "string"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "symbol",
    "outputs": [{"internalType": "string", "name": "", "type": "string"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "decimals",
    "outputs": [{"internalType": "uint8", "name": "", "type": "uint8"}],
    "stateMutability": "pure",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "totalSupply",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "address", "name": "account", "type": "address"}],
    "name": "balanceOf",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "address", "name": "owner", "type": "address"},
      {"internalType": "address", "name": "spender", "type": "address"}
    ],
    "name": "allowance",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "address", "name": "to", "type": "address"},
      {"internalType": "uint256", "name": "value", "type": "uint256"}
    ],
    "name": "transfer",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "address", "name": "spender", "type": "address"},
      {"internalType": "uint256", "name": "amount", "type": "uint256"}
    ],
    "name": "approve",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "address", "name": "from", "type": "address"},
      {"internalType": "address", "name": "to", "type": "address"},
      {"internalType": "uint256", "name": "value", "type": "uint256"}
    ],
    "name": "transferFrom",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "address", "name": "to", "type": "address"},
      {"internalType": "uint256", "name": "amount", "type": "uint256"}
    ],
    "name": "mint",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "amount", "type": "uint256"}],
    "name": "burn",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
] as const;

export const PVP_COMPETITION_ABI = [
  {
    "inputs": [],
    "name": "USDC",
    "outputs": [{"internalType": "contract MockUSDC", "name": "", "type": "address"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "competitionCounter",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "platformFee",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "treasury",
    "outputs": [{"internalType": "address", "name": "", "type": "address"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "name": "competitions",
    "outputs": [
      {
        "components": [
          {"internalType": "address", "name": "creator", "type": "address"},
          {"internalType": "address", "name": "opponent", "type": "address"},
          {"internalType": "string", "name": "tokenA", "type": "string"},
          {"internalType": "string", "name": "tokenB", "type": "string"},
          {"internalType": "uint256", "name": "betAmount", "type": "uint256"},
          {"internalType": "uint256", "name": "duration", "type": "uint256"},
          {"internalType": "bool", "name": "creatorPosition", "type": "bool"},
          {"internalType": "bool", "name": "opponentPosition", "type": "bool"}
        ],
        "internalType": "struct Competition.CompetitionParams",
        "name": "params",
        "type": "tuple"
      },
      {"internalType": "uint256", "name": "createdAt", "type": "uint256"},
      {"internalType": "uint256", "name": "endTime", "type": "uint256"},
      {"internalType": "int64", "name": "startPriceA", "type": "int64"},
      {"internalType": "int64", "name": "startPriceB", "type": "int64"},
      {"internalType": "int64", "name": "endPriceA", "type": "int64"},
      {"internalType": "int64", "name": "endPriceB", "type": "int64"},
      {"internalType": "address", "name": "winner", "type": "address"},
      {"internalType": "enum Competition.CompetitionStatus", "name": "status", "type": "uint8"}
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "string", "name": "_tokenA", "type": "string"},
      {"internalType": "uint256", "name": "_duration", "type": "uint256"},
      {"internalType": "bool", "name": "_creatorPosition", "type": "bool"},
      {"internalType": "uint256", "name": "_amount", "type": "uint256"}
    ],
    "name": "createCompetition",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "uint256", "name": "_competitionId", "type": "uint256"},
      {"internalType": "string", "name": "_tokenB", "type": "string"},
      {"internalType": "bool", "name": "_opponentPosition", "type": "bool"}
    ],
    "name": "joinCompetition",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "_competitionId", "type": "uint256"}],
    "name": "cancelCompetition",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "_competitionId", "type": "uint256"}],
    "name": "resolveCompetition",
    "outputs": [{"internalType": "address", "name": "winner", "type": "address"}],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "string", "name": "token", "type": "string"},
      {"internalType": "address", "name": "priceFeed", "type": "address"}
    ],
    "name": "setPriceFeed",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "string", "name": "token", "type": "string"}],
    "name": "removePriceFeed",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "string", "name": "token", "type": "string"}],
    "name": "isPriceFeedStale",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "view",
    "type": "function"
  }
] as const;

export const MULTIPLE_COMPETITION_ABI = [
  {
    "inputs": [],
    "name": "USDC",
    "outputs": [{"internalType": "contract MockUSDC", "name": "", "type": "address"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "competitionCounter",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "platformFee",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "treasury",
    "outputs": [{"internalType": "address", "name": "", "type": "address"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "name": "competitions",
    "outputs": [
      {"internalType": "address", "name": "creator", "type": "address"},
      {"internalType": "uint256", "name": "betAmount", "type": "uint256"},
      {"internalType": "uint256", "name": "duration", "type": "uint256"},
      {"internalType": "uint256", "name": "createdAt", "type": "uint256"},
      {"internalType": "uint256", "name": "endTime", "type": "uint256"},
      {"internalType": "uint8", "name": "maxPlayers", "type": "uint8"},
      {"internalType": "uint8", "name": "currentPlayers", "type": "uint8"},
      {"internalType": "enum MultipleCompetition.CompetitionStatus", "name": "status", "type": "uint8"},
      {"internalType": "address", "name": "winner", "type": "address"},
      {"internalType": "uint256", "name": "totalPot", "type": "uint256"}
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "uint256", "name": "_duration", "type": "uint256"},
      {"internalType": "uint256", "name": "_amount", "type": "uint256"},
      {"internalType": "uint8", "name": "_maxPlayers", "type": "uint8"},
      {"internalType": "string", "name": "_token", "type": "string"},
      {"internalType": "bool", "name": "_position", "type": "bool"}
    ],
    "name": "createCompetition",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "uint256", "name": "_competitionId", "type": "uint256"},
      {"internalType": "string", "name": "_token", "type": "string"},
      {"internalType": "bool", "name": "_position", "type": "bool"}
    ],
    "name": "joinCompetition",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "_competitionId", "type": "uint256"}],
    "name": "cancelCompetition",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "_competitionId", "type": "uint256"}],
    "name": "resolveCompetition",
    "outputs": [{"internalType": "address", "name": "winner", "type": "address"}],
    "stateMutability": "nonpayable",
    "type": "function"
  }
] as const;

// Types
export interface PvPCompetition {
  params: {
    creator: Address;
    opponent: Address;
    tokenA: string;
    tokenB: string;
    betAmount: bigint;
    duration: bigint;
    creatorPosition: boolean;
    opponentPosition: boolean;
  };
  createdAt: bigint;
  endTime: bigint;
  startPriceA: bigint;
  startPriceB: bigint;
  endPriceA: bigint;
  endPriceB: bigint;
  winner: Address;
  status: number;
}

export interface MultipleCompetition {
  creator: Address;
  betAmount: bigint;
  duration: bigint;
  createdAt: bigint;
  endTime: bigint;
  maxPlayers: number;
  currentPlayers: number;
  status: number;
  winner: Address;
  totalPot: bigint;
}

// Hook untuk MockUSDC
export function useMockUSDC(contractAddress: Address) {
  const { address } = useAccount();
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({ hash });

  // Read functions
  const { data: name } = useReadContract({
    address: contractAddress,
    abi: MOCK_USDC_ABI,
    functionName: 'name',
  });

  const { data: symbol } = useReadContract({
    address: contractAddress,
    abi: MOCK_USDC_ABI,
    functionName: 'symbol',
  });

  const { data: decimals } = useReadContract({
    address: contractAddress,
    abi: MOCK_USDC_ABI,
    functionName: 'decimals',
  });

  const { data: totalSupply } = useReadContract({
    address: contractAddress,
    abi: MOCK_USDC_ABI,
    functionName: 'totalSupply',
  });

  const { data: balance } = useReadContract({
    address: contractAddress,
    abi: MOCK_USDC_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
  });

  // Write functions
  const transfer = (to: Address, amount: string) => {
    writeContract({
      address: contractAddress,
      abi: MOCK_USDC_ABI,
      functionName: 'transfer',
      args: [to, parseEther(amount)],
    });
  };

  const approve = (spender: Address, amount: string) => {
    writeContract({
      address: contractAddress,
      abi: MOCK_USDC_ABI,
      functionName: 'approve',
      args: [spender, parseEther(amount)],
    });
  };

  const mint = (to: Address, amount: string) => {
    writeContract({
      address: contractAddress,
      abi: MOCK_USDC_ABI,
      functionName: 'mint',
      args: [to, parseEther(amount)],
    });
  };

  const burn = (amount: string) => {
    writeContract({
      address: contractAddress,
      abi: MOCK_USDC_ABI,
      functionName: 'burn',
      args: [parseEther(amount)],
    });
  };

  return {
    // Read data
    name,
    symbol,
    decimals,
    totalSupply,
    balance,

    // Write functions
    transfer,
    approve,
    mint,
    burn,

    // Transaction state
    hash,
    isPending,
    isConfirming,
    isConfirmed,
  };
}

// Hook untuk PvP Competition
export function usePvPCompetition() {
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({ hash });

  const contractAddress = CONTRACTS.PVP_MATCH.COMPETITION;

  // Read functions
  const { data: competitionCounter } = useReadContract({
    address: contractAddress,
    abi: PVP_COMPETITION_ABI,
    functionName: 'competitionCounter',
  });

  const { data: platformFee } = useReadContract({
    address: contractAddress,
    abi: PVP_COMPETITION_ABI,
    functionName: 'platformFee',
  });

  const { data: treasury } = useReadContract({
    address: contractAddress,
    abi: PVP_COMPETITION_ABI,
    functionName: 'treasury',
  });

  const { data: usdcAddress } = useReadContract({
    address: contractAddress,
    abi: PVP_COMPETITION_ABI,
    functionName: 'USDC',
  });

  // Get competition by ID
  const getCompetition = (competitionId: number) => {
    const { data } = useReadContract({
      address: contractAddress,
      abi: PVP_COMPETITION_ABI,
      functionName: 'competitions',
      args: [BigInt(competitionId)],
    });
    return data as PvPCompetition | undefined;
  };

  // Write functions
  const createCompetition = (
    tokenA: string,
    duration: number,
    creatorPosition: boolean,
    amount: string,
    value?: string
  ) => {
    writeContract({
      address: contractAddress,
      abi: PVP_COMPETITION_ABI,
      functionName: 'createCompetition',
      args: [tokenA, BigInt(duration), creatorPosition, parseEther(amount)],
      value: value ? parseEther(value) : undefined,
    });
  };

  const joinCompetition = (
    competitionId: number,
    tokenB: string,
    opponentPosition: boolean,
    value?: string
  ) => {
    writeContract({
      address: contractAddress,
      abi: PVP_COMPETITION_ABI,
      functionName: 'joinCompetition',
      args: [BigInt(competitionId), tokenB, opponentPosition],
      value: value ? parseEther(value) : undefined,
    });
  };

  const cancelCompetition = (competitionId: number) => {
    writeContract({
      address: contractAddress,
      abi: PVP_COMPETITION_ABI,
      functionName: 'cancelCompetition',
      args: [BigInt(competitionId)],
    });
  };

  const resolveCompetition = (competitionId: number) => {
    writeContract({
      address: contractAddress,
      abi: PVP_COMPETITION_ABI,
      functionName: 'resolveCompetition',
      args: [BigInt(competitionId)],
    });
  };

  const setPriceFeed = (token: string, priceFeed: Address) => {
    writeContract({
      address: contractAddress,
      abi: PVP_COMPETITION_ABI,
      functionName: 'setPriceFeed',
      args: [token, priceFeed],
    });
  };

  const removePriceFeed = (token: string) => {
    writeContract({
      address: contractAddress,
      abi: PVP_COMPETITION_ABI,
      functionName: 'removePriceFeed',
      args: [token],
    });
  };

  const isPriceFeedStale = (token: string) => {
    const { data } = useReadContract({
      address: contractAddress,
      abi: PVP_COMPETITION_ABI,
      functionName: 'isPriceFeedStale',
      args: [token],
    });
    return data as boolean | undefined;
  };

  return {
    // Read data
    competitionCounter,
    platformFee,
    treasury,
    usdcAddress,
    getCompetition,
    isPriceFeedStale,

    // Write functions
    createCompetition,
    joinCompetition,
    cancelCompetition,
    resolveCompetition,
    setPriceFeed,
    removePriceFeed,

    // Transaction state
    hash,
    isPending,
    isConfirming,
    isConfirmed,
  };
}

// Hook untuk Multiple Competition
export function useMultipleCompetition() {
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({ hash });

  const contractAddress = CONTRACTS.MULTIPLE_COMPETITION.COMPETITION;

  // Read functions
  const { data: competitionCounter } = useReadContract({
    address: contractAddress,
    abi: MULTIPLE_COMPETITION_ABI,
    functionName: 'competitionCounter',
  });

  const { data: platformFee } = useReadContract({
    address: contractAddress,
    abi: MULTIPLE_COMPETITION_ABI,
    functionName: 'platformFee',
  });

  const { data: treasury } = useReadContract({
    address: contractAddress,
    abi: MULTIPLE_COMPETITION_ABI,
    functionName: 'treasury',
  });

  const { data: usdcAddress } = useReadContract({
    address: contractAddress,
    abi: MULTIPLE_COMPETITION_ABI,
    functionName: 'USDC',
  });

  // Get competition by ID
  const getCompetition = (competitionId: number) => {
    const { data } = useReadContract({
      address: contractAddress,
      abi: MULTIPLE_COMPETITION_ABI,
      functionName: 'competitions',
      args: [BigInt(competitionId)],
    });
    return data as MultipleCompetition | undefined;
  };

  // Write functions
  const createCompetition = (
    duration: number,
    amount: string,
    maxPlayers: number,
    token: string,
    position: boolean,
    value?: string
  ) => {
    writeContract({
      address: contractAddress,
      abi: MULTIPLE_COMPETITION_ABI,
      functionName: 'createCompetition',
      args: [BigInt(duration), parseEther(amount), maxPlayers, token, position],
      value: value ? parseEther(value) : undefined,
    });
  };

  const joinCompetition = (
    competitionId: number,
    token: string,
    position: boolean,
    value?: string
  ) => {
    writeContract({
      address: contractAddress,
      abi: MULTIPLE_COMPETITION_ABI,
      functionName: 'joinCompetition',
      args: [BigInt(competitionId), token, position],
      value: value ? parseEther(value) : undefined,
    });
  };

  const cancelCompetition = (competitionId: number) => {
    writeContract({
      address: contractAddress,
      abi: MULTIPLE_COMPETITION_ABI,
      functionName: 'cancelCompetition',
      args: [BigInt(competitionId)],
    });
  };

  const resolveCompetition = (competitionId: number) => {
    writeContract({
      address: contractAddress,
      abi: MULTIPLE_COMPETITION_ABI,
      functionName: 'resolveCompetition',
      args: [BigInt(competitionId)],
    });
  };

  return {
    // Read data
    competitionCounter,
    platformFee,
    treasury,
    usdcAddress,
    getCompetition,

    // Write functions
    createCompetition,
    joinCompetition,
    cancelCompetition,
    resolveCompetition,

    // Transaction state
    hash,
    isPending,
    isConfirming,
    isConfirmed,
  };
}

// Utility functions
export const formatTokenAmount = (amount: bigint | undefined, decimals = 18) => {
  if (!amount) return '0';
  return formatEther(amount);
};

export const parseTokenAmount = (amount: string) => {
  return parseEther(amount);
};

// Competition status enum
export enum CompetitionStatus {
  Created = 0,
  Active = 1,
  Finished = 2,
  Cancelled = 3,
}

// Helper function to get status text
export const getStatusText = (status: number) => {
  switch (status) {
    case CompetitionStatus.Created:
      return 'Created';
    case CompetitionStatus.Active:
      return 'Active';
    case CompetitionStatus.Finished:
      return 'Finished';
    case CompetitionStatus.Cancelled:
      return 'Cancelled';
    default:
      return 'Unknown';
  }
};
