// components/CompetitionCard.tsx
'use client'

import { useState } from 'react'
import { useFormattedCompetitionData } from '@/hooks/useCompetition'
import { formatEther } from 'viem'

interface CompetitionCardProps {
  competitionId: number
}

export function CompetitionCard({ competitionId }: CompetitionCardProps) {
  const { data, isLoading, error, refetch } = useFormattedCompetitionData(competitionId)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await refetch()
    setIsRefreshing(false)
  }

  if (isLoading) {
    return (
      <div className="border rounded-lg p-6 bg-white shadow-sm animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          <div className="h-3 bg-gray-200 rounded w-2/3"></div>
          <div className="h-3 bg-gray-200 rounded w-1/4"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="border rounded-lg p-6 bg-red-50 border-red-200">
        <h3 className="text-red-800 font-semibold">Error Loading Competition</h3>
        <p className="text-red-600 text-sm mt-1">Failed to load competition #{competitionId}</p>
        <button
          onClick={handleRefresh}
          className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
        >
          Retry
        </button>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="border rounded-lg p-6 bg-gray-50">
        <p className="text-gray-600">Competition #{competitionId} not found</p>
      </div>
    )
  }

  const getStatusBadge = () => {
    switch (data.status) {
      case 0: return <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">Pending</span>
      case 1: return <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">Active</span>
      case 2: return <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">Settled</span>
      case 3: return <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">Cancelled</span>
      default: return <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs">Unknown</span>
    }
  }

  return (
    <div className="border rounded-lg p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Competition #{competitionId}
        </h3>
        <div className="flex gap-2 items-center">
          {getStatusBadge()}
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-1 hover:bg-gray-100 rounded transition-colors disabled:opacity-50"
            title="Refresh data"
          >
            <svg className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-gray-600">Token Pair:</span>
          <p className="font-medium">{data.tokenA} / {data.tokenB}</p>
        </div>

        <div>
          <span className="text-gray-600">Bet Amount:</span>
          <p className="font-medium">{formatEther(data.betAmount)} USDC</p>
        </div>

        <div>
          <span className="text-gray-600">Creator:</span>
          <p className="font-mono text-xs">{data.creator.slice(0, 8)}...{data.creator.slice(-6)}</p>
        </div>

        <div>
          <span className="text-gray-600">Opponent:</span>
          <p className="font-mono text-xs">
            {data.opponent === '0x0000000000000000000000000000000000000000'
              ? 'Waiting...'
              : `${data.opponent.slice(0, 8)}...${data.opponent.slice(-6)}`}
          </p>
        </div>

        <div>
          <span className="text-gray-600">Duration:</span>
          <p className="font-medium">{Number(data.duration) / 3600} hours</p>
        </div>

        <div>
          <span className="text-gray-600">Created:</span>
          <p className="font-medium">{data.createdAt.toLocaleDateString()}</p>
        </div>
      </div>

      {data.isActive && (
        <div className="mt-4 p-3 bg-green-50 rounded border-l-4 border-green-400">
          <p className="text-green-800 text-sm font-medium">Competition is live!</p>
          <p className="text-green-600 text-xs mt-1">
            Ends: {data.endTime.toLocaleString()}
          </p>
        </div>
      )}

      {data.isSettled && data.winner !== '0x0000000000000000000000000000000000000000' && (
        <div className="mt-4 p-3 bg-blue-50 rounded border-l-4 border-blue-400">
          <p className="text-blue-800 text-sm font-medium">Winner:</p>
          <p className="text-blue-600 text-xs font-mono mt-1">
            {data.winner.slice(0, 8)}...{data.winner.slice(-6)}
          </p>
        </div>
      )}

      {/* Real-time price data (jika tersedia) */}
      {data.isActive && (
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
          <div className="bg-gray-50 p-2 rounded">
            <span className="text-gray-600">Start Price A:</span>
            <p className="font-medium">${(Number(data.startPriceA) / 100000000).toFixed(4)}</p>
          </div>
          <div className="bg-gray-50 p-2 rounded">
            <span className="text-gray-600">Start Price B:</span>
            <p className="font-medium">${(Number(data.startPriceB) / 100000000).toFixed(4)}</p>
          </div>
        </div>
      )}
    </div>
  )
}
