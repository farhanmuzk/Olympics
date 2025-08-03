// hooks/useEventMonitoring.ts
import { useWatchContractEvent } from 'wagmi'
import { useState, useCallback } from 'react'
import { CONTRACTS, COMPETITION_ABI } from '@/libs/contracts'
import { Log } from 'viem'

export interface ContractEvent {
  id: string
  eventName: string
  blockNumber: bigint
  timestamp: Date
  data: any
  transactionHash: string
}

export function useCompetitionEvents() {
  const [events, setEvents] = useState<ContractEvent[]>([])

  const addEvent = useCallback((eventName: string, logs: Log[], data: any) => {
    const newEvent: ContractEvent = {
      id: `${eventName}-${Date.now()}-${Math.random()}`,
      eventName,
      blockNumber: logs[0]?.blockNumber || 0n,
      timestamp: new Date(),
      data,
      transactionHash: logs[0]?.transactionHash || ''
    }

    setEvents(prev => [newEvent, ...prev.slice(0, 9)]) // Keep only last 10 events
  }, [])

  // Monitor CompetitionCreated events
  useWatchContractEvent({
    address: CONTRACTS.COMPETITION,
    abi: COMPETITION_ABI,
    eventName: 'CompetitionCreated',
    onLogs(logs) {
      logs.forEach(log => {
        addEvent('CompetitionCreated', [log], {
          competitionId: log.args.competitionId,
          creator: log.args.creator,
          startPriceA: log.args.startPriceA,
          tokenA: log.args.tokenA,
          tokenB: log.args.tokenB,
          betAmount: log.args.betAmount,
          duration: log.args.duration
        })
      })
    },
  })

  // Monitor CompetitionJoined events
  useWatchContractEvent({
    address: CONTRACTS.COMPETITION,
    abi: COMPETITION_ABI,
    eventName: 'CompetitionJoined',
    onLogs(logs) {
      logs.forEach(log => {
        addEvent('CompetitionJoined', [log], {
          competitionId: log.args.competitionId,
          opponent: log.args.opponent
        })
      })
    },
  })

  // Monitor CompetitionSettled events
  useWatchContractEvent({
    address: CONTRACTS.COMPETITION,
    abi: COMPETITION_ABI,
    eventName: 'CompetitionSettled',
    onLogs(logs) {
      logs.forEach(log => {
        addEvent('CompetitionSettled', [log], {
          competitionId: log.args.competitionId,
          winner: log.args.winner,
          endPriceA: log.args.endPriceA,
          endPriceB: log.args.endPriceB
        })
      })
    },
  })

  // Monitor CompetitionCancelled events
  useWatchContractEvent({
    address: CONTRACTS.COMPETITION,
    abi: COMPETITION_ABI,
    eventName: 'CompetitionCancelled',
    onLogs(logs) {
      logs.forEach(log => {
        addEvent('CompetitionCancelled', [log], {
          competitionId: log.args.competitionId,
          creator: log.args.creator
        })
      })
    },
  })

  return {
    events,
    clearEvents: () => setEvents([])
  }
}

// Hook untuk monitoring block number (untuk mengetahui network activity)
export function useBlockNumber() {
  const [currentBlock, setCurrentBlock] = useState<bigint>(0n)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())

  // Bisa ditambahkan logic untuk watch block number changes
  // useWatchBlockNumber({
  //   onBlockNumber(blockNumber) {
  //     setCurrentBlock(blockNumber)
  //     setLastUpdate(new Date())
  //   },
  // })

  return {
    currentBlock,
    lastUpdate
  }
}
