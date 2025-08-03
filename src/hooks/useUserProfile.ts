// hooks/useUserProfile.ts
import { useAccount, useBalance, useReadContract, useReadContracts } from 'wagmi';
import { Address } from 'viem';
import {
  CONTRACTS,
  PVP_COMPETITION_ABI,
  MULTIPLE_COMPETITION_ABI,
  useMockUSDC,
  PvPCompetition,
  MultipleCompetition,
  CompetitionStatus,
  formatTokenAmount
} from '@/libs/contracts';

// Hook untuk mendapatkan data user profile lengkap
export function useUserProfile() {
  const { address } = useAccount();
  const { data: ethBalance } = useBalance({ address });

  // Get USDC balances from both contracts
  const pvpUsdcBalance = useMockUSDC(CONTRACTS.PVP_MATCH.MOCK_USDC);
  const multipleUsdcBalance = useMockUSDC(CONTRACTS.MULTIPLE_COMPETITION.MOCK_USDC);

  // Get competition counters to fetch all competitions
  const { data: pvpCompetitionCounter } = useReadContract({
    address: CONTRACTS.PVP_MATCH.COMPETITION,
    abi: PVP_COMPETITION_ABI,
    functionName: 'competitionCounter',
  });

  const { data: multipleCompetitionCounter } = useReadContract({
    address: CONTRACTS.MULTIPLE_COMPETITION.COMPETITION,
    abi: MULTIPLE_COMPETITION_ABI,
    functionName: 'competitionCounter',
  });

  return {
    address,
    ethBalance,
    pvpUsdcBalance: pvpUsdcBalance.balance,
    multipleUsdcBalance: multipleUsdcBalance.balance,
    pvpCompetitionCounter,
    multipleCompetitionCounter,
    isConnected: !!address,
    formattedEthBalance: ethBalance ? formatTokenAmount(ethBalance.value) : '0',
    formattedPvpUsdcBalance: pvpUsdcBalance.balance ? formatTokenAmount(pvpUsdcBalance.balance) : '0',
    formattedMultipleUsdcBalance: multipleUsdcBalance.balance ? formatTokenAmount(multipleUsdcBalance.balance) : '0',
  };
}

// Hook untuk mendapatkan competitions yang dibuat oleh user
export function useUserCreatedCompetitions(userAddress?: Address) {
  const { data: pvpCompetitionCounter } = useReadContract({
    address: CONTRACTS.PVP_MATCH.COMPETITION,
    abi: PVP_COMPETITION_ABI,
    functionName: 'competitionCounter',
  });

  const { data: multipleCompetitionCounter } = useReadContract({
    address: CONTRACTS.MULTIPLE_COMPETITION.COMPETITION,
    abi: MULTIPLE_COMPETITION_ABI,
    functionName: 'competitionCounter',
  });

  // Get all PvP competitions
  const pvpCompetitionIds = pvpCompetitionCounter
    ? Array.from({ length: Number(pvpCompetitionCounter) }, (_, i) => i + 1)
    : [];

  const { data: pvpCompetitions } = useReadContracts({
    contracts: pvpCompetitionIds.map(id => ({
      address: CONTRACTS.PVP_MATCH.COMPETITION,
      abi: PVP_COMPETITION_ABI,
      functionName: 'competitions',
      args: [BigInt(id)],
    })),
    query: {
      enabled: pvpCompetitionIds.length > 0 && !!userAddress,
    }
  });

  // Get all Multiple competitions
  const multipleCompetitionIds = multipleCompetitionCounter
    ? Array.from({ length: Number(multipleCompetitionCounter) }, (_, i) => i + 1)
    : [];

  const { data: multipleCompetitions } = useReadContracts({
    contracts: multipleCompetitionIds.map(id => ({
      address: CONTRACTS.MULTIPLE_COMPETITION.COMPETITION,
      abi: MULTIPLE_COMPETITION_ABI,
      functionName: 'competitions',
      args: [BigInt(id)],
    })),
    query: {
      enabled: multipleCompetitionIds.length > 0 && !!userAddress,
    }
  });

  // Filter competitions created by user
  const userPvpCompetitions = pvpCompetitions?.filter((comp) => {
    if (comp.status === 'success' && comp.result) {
      const competition = comp.result as unknown as PvPCompetition;
      return competition.params.creator.toLowerCase() === userAddress?.toLowerCase();
    }
    return false;
  }).map((comp, index) => ({
    id: pvpCompetitionIds[pvpCompetitions.indexOf(comp)],
    type: 'pvp' as const,
    data: comp.result as unknown as PvPCompetition,
  })) || [];

  const userMultipleCompetitions = multipleCompetitions?.filter((comp) => {
    if (comp.status === 'success' && comp.result) {
      const competition = comp.result as unknown as MultipleCompetition;
      return competition.creator.toLowerCase() === userAddress?.toLowerCase();
    }
    return false;
  }).map((comp, index) => ({
    id: multipleCompetitionIds[multipleCompetitions.indexOf(comp)],
    type: 'multiple' as const,
    data: comp.result as unknown as MultipleCompetition,
  })) || [];

  return {
    pvpCompetitions: userPvpCompetitions,
    multipleCompetitions: userMultipleCompetitions,
    totalCreated: userPvpCompetitions.length + userMultipleCompetitions.length,
    isLoading: !pvpCompetitions && !multipleCompetitions,
  };
}

// Hook untuk mendapatkan competitions yang diikuti user (sebagai opponent)
export function useUserJoinedCompetitions(userAddress?: Address) {
  const { data: pvpCompetitionCounter } = useReadContract({
    address: CONTRACTS.PVP_MATCH.COMPETITION,
    abi: PVP_COMPETITION_ABI,
    functionName: 'competitionCounter',
  });

  // Get all PvP competitions
  const pvpCompetitionIds = pvpCompetitionCounter
    ? Array.from({ length: Number(pvpCompetitionCounter) }, (_, i) => i + 1)
    : [];

  const { data: pvpCompetitions } = useReadContracts({
    contracts: pvpCompetitionIds.map(id => ({
      address: CONTRACTS.PVP_MATCH.COMPETITION,
      abi: PVP_COMPETITION_ABI,
      functionName: 'competitions',
      args: [BigInt(id)],
    })),
    query: {
      enabled: pvpCompetitionIds.length > 0 && !!userAddress,
    }
  });

  // Filter competitions where user is opponent
  const joinedCompetitions = pvpCompetitions?.filter((comp) => {
    if (comp.status === 'success' && comp.result) {
      const competition = comp.result as unknown as PvPCompetition;
      return competition.params.opponent.toLowerCase() === userAddress?.toLowerCase();
    }
    return false;
  }).map((comp, index) => ({
    id: pvpCompetitionIds[pvpCompetitions.indexOf(comp)],
    type: 'pvp' as const,
    data: comp.result as unknown as PvPCompetition,
  })) || [];

  return {
    joinedCompetitions,
    totalJoined: joinedCompetitions.length,
    isLoading: !pvpCompetitions,
  };
}

// Hook untuk mendapatkan statistik user
export function useUserStats(userAddress?: Address) {
  const { pvpCompetitions, multipleCompetitions } = useUserCreatedCompetitions(userAddress);
  const { joinedCompetitions } = useUserJoinedCompetitions(userAddress);

  // Combine all competitions user participated in
  const allUserCompetitions = [...pvpCompetitions, ...joinedCompetitions];

  // Calculate stats from competitions
  const stats = {
    totalCompetitions: allUserCompetitions.length + multipleCompetitions.length,
    totalCreated: pvpCompetitions.length + multipleCompetitions.length,
    totalJoined: joinedCompetitions.length,
    totalWins: 0,
    totalLosses: 0,
    totalEarnings: BigInt(0),
    totalBetAmount: BigInt(0),
    winRate: 0,
    activeCompetitions: 0,
  };

  // Calculate PvP stats (created + joined)
  allUserCompetitions.forEach(comp => {
    const competition = comp.data;
    stats.totalBetAmount += competition.params.betAmount;

    if (competition.status === CompetitionStatus.Active) {
      stats.activeCompetitions++;
    }

    if (competition.status === CompetitionStatus.Finished) {
      if (competition.winner.toLowerCase() === userAddress?.toLowerCase()) {
        stats.totalWins++;
        // Winner gets the total pot minus platform fee
        stats.totalEarnings += competition.params.betAmount * BigInt(2);
      } else if (competition.winner !== '0x0000000000000000000000000000000000000000') {
        stats.totalLosses++;
      }
    }
  });

  // Calculate Multiple competition stats
  multipleCompetitions.forEach(comp => {
    const competition = comp.data;
    stats.totalBetAmount += competition.betAmount;

    if (competition.status === CompetitionStatus.Active) {
      stats.activeCompetitions++;
    }

    if (competition.status === CompetitionStatus.Finished) {
      if (competition.winner.toLowerCase() === userAddress?.toLowerCase()) {
        stats.totalWins++;
        stats.totalEarnings += competition.totalPot;
      } else if (competition.winner !== '0x0000000000000000000000000000000000000000') {
        stats.totalLosses++;
      }
    }
  });

  // Calculate win rate
  const totalFinished = stats.totalWins + stats.totalLosses;
  stats.winRate = totalFinished > 0 ? (stats.totalWins / totalFinished) * 100 : 0;

  return {
    ...stats,
    formattedEarnings: formatTokenAmount(stats.totalEarnings),
    formattedBetAmount: formatTokenAmount(stats.totalBetAmount),
  };
}

// Hook untuk mendapatkan recent matches/competitions
export function useUserRecentMatches(userAddress?: Address, limit = 5) {
  const { pvpCompetitions, multipleCompetitions } = useUserCreatedCompetitions(userAddress);
  const { joinedCompetitions } = useUserJoinedCompetitions(userAddress);

  // Combine and sort by creation time
  const allCompetitions = [
    ...pvpCompetitions.map(comp => ({
      ...comp,
      createdAt: comp.data.createdAt,
      endTime: comp.data.endTime,
      status: comp.data.status,
      winner: comp.data.winner,
      betAmount: comp.data.params.betAmount,
    })),
    ...joinedCompetitions.map(comp => ({
      ...comp,
      createdAt: comp.data.createdAt,
      endTime: comp.data.endTime,
      status: comp.data.status,
      winner: comp.data.winner,
      betAmount: comp.data.params.betAmount,
    })),
    ...multipleCompetitions.map(comp => ({
      ...comp,
      createdAt: comp.data.createdAt,
      endTime: comp.data.endTime,
      status: comp.data.status,
      winner: comp.data.winner,
      betAmount: comp.data.betAmount,
    })),
  ].sort((a, b) => Number(b.createdAt) - Number(a.createdAt));

  return {
    recentMatches: allCompetitions.slice(0, limit),
    totalMatches: allCompetitions.length,
  };
}
