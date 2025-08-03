// components/CompetitionActions.tsx
'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'
import { useCompetitionActions } from '@/hooks/useWriteCompetition'
import { useFormattedCompetitionData } from '@/hooks/useCompetition'

interface CompetitionActionsProps {
  competitionId: number
}

export function CompetitionActions({ competitionId }: CompetitionActionsProps) {
  const { address, isConnected } = useAccount()
  const { data: competition, refetch } = useFormattedCompetitionData(competitionId)
  const actions = useCompetitionActions()

  const [showJoinForm, setShowJoinForm] = useState(false)
  const [joinParams, setJoinParams] = useState({
    tokenB: 'BTC',
    opponentPosition: true,
    amount: '0.01'
  })

  // Check if user can perform actions
  const canJoin = competition &&
    competition.status === 0 && // PENDING
    competition.creator !== address &&
    competition.opponent === '0x0000000000000000000000000000000000000000'

  const canCancel = competition &&
    competition.status === 0 && // PENDING
    competition.creator === address

  const canResolve = competition &&
    competition.status === 1 && // ACTIVE
    competition.endTime < new Date()

  const handleJoin = async () => {
    if (!competition) return

    try {
      await actions.join.joinCompetition({
        competitionId,
        tokenB: joinParams.tokenB,
        opponentPosition: joinParams.opponentPosition,
        amount: joinParams.amount
      })

      // Refresh data setelah transaction confirmed
      if (actions.join.isConfirmed) {
        await refetch()
        setShowJoinForm(false)
      }
    } catch (error) {
      console.error('Failed to join competition:', error)
    }
  }

  const handleCancel = async () => {
    if (window.confirm('Are you sure you want to cancel this competition?')) {
      try {
        await actions.cancel.cancelCompetition(competitionId)
        if (actions.cancel.isConfirmed) {
          await refetch()
        }
      } catch (error) {
        console.error('Failed to cancel competition:', error)
      }
    }
  }

  const handleResolve = async () => {
    if (window.confirm('Resolve this competition? This action cannot be undone.')) {
      try {
        await actions.resolve.resolveCompetition(competitionId)
        if (actions.resolve.isConfirmed) {
          await refetch()
        }
      } catch (error) {
        console.error('Failed to resolve competition:', error)
      }
    }
  }

  if (!isConnected) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800 text-sm">
          Connect your wallet to interact with this competition
        </p>
      </div>
    )
  }

  if (!competition) {
    return null
  }

  return (
    <div className="space-y-4">
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2">
        {canJoin && (
          <button
            onClick={() => setShowJoinForm(true)}
            disabled={actions.isAnyPending}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {actions.join.isPending ? 'Joining...' : 'Join Competition'}
          </button>
        )}

        {canCancel && (
          <button
            onClick={handleCancel}
            disabled={actions.isAnyPending}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {actions.cancel.isPending ? 'Cancelling...' : 'Cancel Competition'}
          </button>
        )}

        {canResolve && (
          <button
            onClick={handleResolve}
            disabled={actions.isAnyPending}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {actions.resolve.isPending ? 'Resolving...' : 'Resolve Competition'}
          </button>
        )}
      </div>

      {/* Join Form Modal */}
      {showJoinForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Join Competition #{competitionId}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Token B (Your Prediction)
                </label>
                <select
                  value={joinParams.tokenB}
                  onChange={(e) => setJoinParams(prev => ({ ...prev, tokenB: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="BTC">Bitcoin (BTC)</option>
                  <option value="ETH">Ethereum (ETH)</option>
                  <option value="SOL">Solana (SOL)</option>
                  <option value="USDT">Tether (USDT)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Position
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={joinParams.opponentPosition === true}
                      onChange={() => setJoinParams(prev => ({ ...prev, opponentPosition: true }))}
                      className="mr-2"
                    />
                    Up (Bullish)
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={joinParams.opponentPosition === false}
                      onChange={() => setJoinParams(prev => ({ ...prev, opponentPosition: false }))}
                      className="mr-2"
                    />
                    Down (Bearish)
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bet Amount (XTZ)
                </label>
                <input
                  type="number"
                  step="0.001"
                  value={joinParams.amount}
                  onChange={(e) => setJoinParams(prev => ({ ...prev, amount: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0.01"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Must match competition bet amount: {competition.betAmount ? (Number(competition.betAmount) / 10**18).toString() : '0'} XTZ
                </p>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={handleJoin}
                disabled={actions.join.isPending}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {actions.join.isPending ? 'Joining...' : 'Join Competition'}
              </button>
              <button
                onClick={() => setShowJoinForm(false)}
                disabled={actions.join.isPending}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 disabled:opacity-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Status */}
      {actions.isAnyPending && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-blue-800 text-sm">
              Transaction pending... Please wait for confirmation.
            </p>
          </div>
        </div>
      )}

      {actions.isAnyConfirming && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-yellow-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-yellow-800 text-sm">
              Waiting for blockchain confirmation...
            </p>
          </div>
        </div>
      )}

      {/* Transaction Success */}
      {(actions.create.isConfirmed || actions.join.isConfirmed ||
        actions.resolve.isConfirmed || actions.cancel.isConfirmed) && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center">
            <svg className="h-5 w-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-green-800 text-sm">
              Transaction confirmed successfully!
            </p>
          </div>
        </div>
      )}

      {/* Error Messages */}
      {(actions.create.error || actions.join.error ||
        actions.resolve.error || actions.cancel.error) && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-start">
            <svg className="h-5 w-5 text-red-500 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-red-800 text-sm font-medium">Transaction Failed</p>
              <p className="text-red-600 text-xs mt-1">
                {actions.create.error?.message ||
                 actions.join.error?.message ||
                 actions.resolve.error?.message ||
                 actions.cancel.error?.message}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Hash Links */}
      {(actions.create.hash || actions.join.hash ||
        actions.resolve.hash || actions.cancel.hash) && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-gray-700 text-sm mb-2">Transaction Hash:</p>
          <div className="flex items-center space-x-2">
            <code className="text-xs bg-white px-2 py-1 rounded border font-mono">
              {(actions.create.hash || actions.join.hash ||
                actions.resolve.hash || actions.cancel.hash)?.slice(0, 20)}...
            </code>
            <a
              href={`https://testnet.explorer.etherlink.com/tx/${actions.create.hash || actions.join.hash || actions.resolve.hash || actions.cancel.hash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 text-xs underline"
            >
              View on Explorer
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
