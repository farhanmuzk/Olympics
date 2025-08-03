// hooks/useWriteCompetition.ts
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther } from 'viem'
import { CONTRACTS, COMPETITION_ABI, MULTIPLE_COMPETITION_ABI } from '@/libs/contracts'
import { useState } from 'react'

// Hook untuk membuat competition baru
export function useCreateCompetition() {
  const [isCreating, setIsCreating] = useState(false)
  const { writeContract, data: hash, error, isPending } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  const createCompetition = async (params: {
    tokenA: string
    duration: number // in seconds
    creatorPosition: boolean
    amount: string // in ETH/XTZ
  }) => {
    setIsCreating(true)
    try {
      await writeContract({
        address: CONTRACTS.COMPETITION,
        abi: COMPETITION_ABI,
        functionName: 'createCompetition',
        args: [
          params.tokenA,
          BigInt(params.duration),
          params.creatorPosition,
          parseEther(params.amount)
        ],
        value: parseEther(params.amount)
      })
    } catch (err) {
      console.error('Error creating competition:', err)
    } finally {
      setIsCreating(false)
    }
  }

  return {
    createCompetition,
    hash,
    error,
    isPending: isPending || isCreating,
    isConfirming,
    isConfirmed
  }
}

// Hook untuk join competition
export function useJoinCompetition() {
  const [isJoining, setIsJoining] = useState(false)
  const { writeContract, data: hash, error, isPending } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  const joinCompetition = async (params: {
    competitionId: number
    tokenB: string
    opponentPosition: boolean
    amount: string
  }) => {
    setIsJoining(true)
    try {
      await writeContract({
        address: CONTRACTS.COMPETITION,
        abi: COMPETITION_ABI,
        functionName: 'joinCompetition',
        args: [
          BigInt(params.competitionId),
          params.tokenB,
          params.opponentPosition
        ],
        value: parseEther(params.amount)
      })
    } catch (err) {
      console.error('Error joining competition:', err)
    } finally {
      setIsJoining(false)
    }
  }

  return {
    joinCompetition,
    hash,
    error,
    isPending: isPending || isJoining,
    isConfirming,
    isConfirmed
  }
}

// Hook untuk resolve/settle competition
export function useResolveCompetition() {
  const [isResolving, setIsResolving] = useState(false)
  const { writeContract, data: hash, error, isPending } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  const resolveCompetition = async (competitionId: number) => {
    setIsResolving(true)
    try {
      await writeContract({
        address: CONTRACTS.COMPETITION,
        abi: COMPETITION_ABI,
        functionName: 'resolveCompetition',
        args: [BigInt(competitionId)]
      })
    } catch (err) {
      console.error('Error resolving competition:', err)
    } finally {
      setIsResolving(false)
    }
  }

  return {
    resolveCompetition,
    hash,
    error,
    isPending: isPending || isResolving,
    isConfirming,
    isConfirmed
  }
}

// Hook untuk cancel competition
export function useCancelCompetition() {
  const [isCancelling, setIsCancelling] = useState(false)
  const { writeContract, data: hash, error, isPending } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  const cancelCompetition = async (competitionId: number) => {
    setIsCancelling(true)
    try {
      await writeContract({
        address: CONTRACTS.COMPETITION,
        abi: COMPETITION_ABI,
        functionName: 'cancelCompetition',
        args: [BigInt(competitionId)]
      })
    } catch (err) {
      console.error('Error cancelling competition:', err)
    } finally {
      setIsCancelling(false)
    }
  }

  return {
    cancelCompetition,
    hash,
    error,
    isPending: isPending || isCancelling,
    isConfirming,
    isConfirmed
  }
}

// Combined hook dengan semua write functions
export function useCompetitionActions() {
  const createHook = useCreateCompetition()
  const joinHook = useJoinCompetition()
  const resolveHook = useResolveCompetition()
  const cancelHook = useCancelCompetition()

  return {
    create: createHook,
    join: joinHook,
    resolve: resolveHook,
    cancel: cancelHook,

    // Combined pending state
    isAnyPending: createHook.isPending || joinHook.isPending ||
                  resolveHook.isPending || cancelHook.isPending,

    // Combined confirming state
    isAnyConfirming: createHook.isConfirming || joinHook.isConfirming ||
                     resolveHook.isConfirming || cancelHook.isConfirming
  }
}
