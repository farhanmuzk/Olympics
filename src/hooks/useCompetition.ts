// hooks/useCompetition.ts
import { useReadContract, useReadContracts } from 'wagmi'
import { CONTRACTS, COMPETITION_ABI, MULTIPLE_COMPETITION_ABI } from '@/libs/contracts'

// Hook untuk mendapatkan data competition tunggal
export function useCompetitionData(competitionId: number | bigint) {
  return useReadContract({
    address: CONTRACTS.COMPETITION,
    abi: COMPETITION_ABI,
    functionName: 'competitions',
    args: [BigInt(competitionId)],
    query: {
      enabled: competitionId !== undefined,
      refetchInterval: 10000, // Auto-refresh setiap 10 detik
    }
  })
}

// Hook untuk mendapatkan multiple competition data
export function useMultipleCompetitionData(competitionId: number | bigint) {
  return useReadContract({
    address: CONTRACTS.MULTIPLE_COMPETITION,
    abi: MULTIPLE_COMPETITION_ABI,
    functionName: 'competitions',
    args: [BigInt(competitionId)],
    query: {
      enabled: competitionId !== undefined,
      refetchInterval: 10000,
    }
  })
}

// Hook untuk mendapatkan competition counter
export function useCompetitionCounter() {
  return useReadContract({
    address: CONTRACTS.COMPETITION,
    abi: COMPETITION_ABI,
    functionName: 'competitionCounter',
    query: {
      refetchInterval: 30000, // Refresh setiap 30 detik
    }
  })
}

// Hook untuk mendapatkan semua competitions yang aktif
export function useAllCompetitions() {
  const { data: totalCompetitions } = useCompetitionCounter()

  const competitionIds = totalCompetitions
    ? Array.from({ length: Number(totalCompetitions) }, (_, i) => i + 1)
    : []

  return useReadContracts({
    contracts: competitionIds.map(id => ({
      address: CONTRACTS.COMPETITION,
      abi: COMPETITION_ABI,
      functionName: 'competitions',
      args: [BigInt(id)],
    })),
    query: {
      enabled: competitionIds.length > 0,
      refetchInterval: 15000, // Refresh setiap 15 detik
    }
  })
}

// Helper hook untuk format data competition
export function useFormattedCompetitionData(competitionId: number | bigint) {
  const { data, isLoading, error, refetch } = useCompetitionData(competitionId)

  const formattedData = data ? {
    id: competitionId,
    creator: data.params.creator,
    opponent: data.params.opponent,
    tokenA: data.params.tokenA,
    tokenB: data.params.tokenB,
    betAmount: data.params.betAmount,
    duration: data.params.duration,
    creatorPosition: data.params.creatorPosition,
    opponentPosition: data.params.opponentPosition,
    createdAt: new Date(Number(data.createdAt) * 1000),
    endTime: new Date(Number(data.endTime) * 1000),
    startPriceA: data.startPriceA,
    startPriceB: data.startPriceB,
    endPriceA: data.endPriceA,
    endPriceB: data.endPriceB,
    winner: data.winner,
    status: data.status,
    isActive: data.status === 1,
    isSettled: data.status === 2,
    isCancelled: data.status === 3,
  } : null

  return {
    data: formattedData,
    isLoading,
    error,
    refetch
  }
}
