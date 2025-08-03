// components/EventMonitor.tsx
'use client'

import { useCompetitionEvents } from '@/hooks/useEventMonitoring'
import { formatEther } from 'viem'

export function EventMonitor() {
  const { events, clearEvents } = useCompetitionEvents()

  const getEventIcon = (eventName: string) => {
    switch (eventName) {
      case 'CompetitionCreated':
        return '🎯'
      case 'CompetitionJoined':
        return '🤝'
      case 'CompetitionSettled':
        return '🏆'
      case 'CompetitionCancelled':
        return '❌'
      default:
        return '📡'
    }
  }

  const getEventColor = (eventName: string) => {
    switch (eventName) {
      case 'CompetitionCreated':
        return 'border-blue-400 bg-blue-50'
      case 'CompetitionJoined':
        return 'border-green-400 bg-green-50'
      case 'CompetitionSettled':
        return 'border-purple-400 bg-purple-50'
      case 'CompetitionCancelled':
        return 'border-red-400 bg-red-50'
      default:
        return 'border-gray-400 bg-gray-50'
    }
  }

  const formatEventData = (eventName: string, data: any) => {
    switch (eventName) {
      case 'CompetitionCreated':
        return (
          <div className="text-sm">
            <p><strong>Competition #{data.competitionId?.toString()}</strong> created</p>
            <p>Creator: {data.creator}</p>
            <p>Pair: {data.tokenA} / {data.tokenB}</p>
            <p>Bet: {data.betAmount ? formatEther(data.betAmount) : '0'} USDC</p>
          </div>
        )
      case 'CompetitionJoined':
        return (
          <div className="text-sm">
            <p><strong>Competition #{data.competitionId?.toString()}</strong> joined</p>
            <p>Opponent: {data.opponent}</p>
          </div>
        )
      case 'CompetitionSettled':
        return (
          <div className="text-sm">
            <p><strong>Competition #{data.competitionId?.toString()}</strong> settled</p>
            <p>Winner: {data.winner}</p>
            <p>End Price A: ${(Number(data.endPriceA) / 100000000).toFixed(4)}</p>
            <p>End Price B: ${(Number(data.endPriceB) / 100000000).toFixed(4)}</p>
          </div>
        )
      case 'CompetitionCancelled':
        return (
          <div className="text-sm">
            <p><strong>Competition #{data.competitionId?.toString()}</strong> cancelled</p>
            <p>Creator: {data.creator}</p>
          </div>
        )
      default:
        return <div className="text-sm">Unknown event</div>
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Real-time Contract Events
        </h3>
        <div className="flex items-center space-x-2">
          {events.length > 0 && (
            <button
              onClick={clearEvents}
              className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded transition-colors"
            >
              Clear
            </button>
          )}
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">Live</span>
          </div>
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {events.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">📡</div>
            <p className="text-sm">Waiting for contract events...</p>
            <p className="text-xs text-gray-400 mt-1">
              Events will appear here in real-time when transactions occur
            </p>
          </div>
        ) : (
          events.map((event) => (
            <div
              key={event.id}
              className={`p-4 rounded-lg border-l-4 ${getEventColor(event.eventName)} transition-all duration-300 hover:shadow-sm`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <span className="text-lg">{getEventIcon(event.eventName)}</span>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-gray-900">{event.eventName}</h4>
                      <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                        Block #{event.blockNumber.toString()}
                      </span>
                    </div>
                    {formatEventData(event.eventName, event.data)}
                  </div>
                </div>
                <div className="text-right text-xs text-gray-500">
                  <p>{event.timestamp.toLocaleTimeString()}</p>
                  <p className="font-mono mt-1">
                    {event.transactionHash.slice(0, 8)}...
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {events.length > 0 && (
        <div className="mt-4 pt-4 border-t text-xs text-gray-500 text-center">
          Showing {events.length} recent events • Auto-updating in real-time
        </div>
      )}
    </div>
  )
}
