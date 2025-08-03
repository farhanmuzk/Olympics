// components/CreateCompetitionForm.tsx
'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'
import { useCreateCompetition } from '@/hooks/useWriteCompetition'

export function CreateCompetitionForm() {
  const { isConnected } = useAccount()
  const { createCompetition, isPending, isConfirming, isConfirmed, error, hash } = useCreateCompetition()

  const [formData, setFormData] = useState({
    tokenA: 'ETH',
    duration: 24, // hours
    creatorPosition: true, // true = up, false = down
    amount: '0.01'
  })

  const [showForm, setShowForm] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      await createCompetition({
        tokenA: formData.tokenA,
        duration: formData.duration * 3600, // convert hours to seconds
        creatorPosition: formData.creatorPosition,
        amount: formData.amount
      })

      if (isConfirmed) {
        setShowForm(false)
        // Reset form
        setFormData({
          tokenA: 'ETH',
          duration: 24,
          creatorPosition: true,
          amount: '0.01'
        })
      }
    } catch (err) {
      console.error('Error creating competition:', err)
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (!isConnected) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-yellow-800 mb-2">
          Create New Competition
        </h3>
        <p className="text-yellow-700 text-sm">
          Connect your wallet to create a new price prediction competition.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Create New Competition
        </h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {showForm ? 'Cancel' : 'Create Competition'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Token Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Token to Predict
            </label>
            <select
              value={formData.tokenA}
              onChange={(e) => handleInputChange('tokenA', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="ETH">Ethereum (ETH)</option>
              <option value="BTC">Bitcoin (BTC)</option>
              <option value="SOL">Solana (SOL)</option>
              <option value="ADA">Cardano (ADA)</option>
              <option value="DOT">Polkadot (DOT)</option>
              <option value="AVAX">Avalanche (AVAX)</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Choose the cryptocurrency for price prediction
            </p>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Competition Duration
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[1, 6, 12, 24, 48, 72, 168].map((hours) => (
                <button
                  key={hours}
                  type="button"
                  onClick={() => handleInputChange('duration', hours)}
                  className={`px-3 py-2 text-sm rounded-md border transition-colors ${
                    formData.duration === hours
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {hours === 168 ? '1 week' : `${hours}h`}
                </button>
              ))}
            </div>
            <div className="mt-2">
              <input
                type="number"
                min="1"
                max="168"
                value={formData.duration}
                onChange={(e) => handleInputChange('duration', Number(e.target.value))}
                className="w-24 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-600 ml-2">hours (custom)</span>
            </div>
          </div>

          {/* Position */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Position
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleInputChange('creatorPosition', true)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  formData.creatorPosition
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                }`}
              >
                <div className="text-2xl mb-1">📈</div>
                <div className="font-medium">Bullish (Up)</div>
                <div className="text-xs opacity-75">Price will increase</div>
              </button>
              <button
                type="button"
                onClick={() => handleInputChange('creatorPosition', false)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  !formData.creatorPosition
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                }`}
              >
                <div className="text-2xl mb-1">📉</div>
                <div className="font-medium">Bearish (Down)</div>
                <div className="text-xs opacity-75">Price will decrease</div>
              </button>
            </div>
          </div>

          {/* Bet Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bet Amount (XTZ)
            </label>
            <div className="grid grid-cols-4 gap-2 mb-2">
              {['0.01', '0.05', '0.1', '0.5'].map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => handleInputChange('amount', amount)}
                  className={`px-3 py-2 text-sm rounded-md border transition-colors ${
                    formData.amount === amount
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {amount} XTZ
                </button>
              ))}
            </div>
            <input
              type="number"
              step="0.001"
              min="0.001"
              value={formData.amount}
              onChange={(e) => handleInputChange('amount', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter custom amount"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Minimum bet: 0.001 XTZ • Your opponent must match this amount
            </p>
          </div>

          {/* Competition Preview */}
          <div className="bg-gray-50 p-4 rounded-lg border">
            <h4 className="font-medium text-gray-900 mb-2">Competition Preview</h4>
            <div className="space-y-1 text-sm text-gray-600">
              <p>Token: <span className="font-medium text-gray-900">{formData.tokenA}</span></p>
              <p>Duration: <span className="font-medium text-gray-900">{formData.duration} hours</span></p>
              <p>Your Position: <span className={`font-medium ${formData.creatorPosition ? 'text-green-600' : 'text-red-600'}`}>
                {formData.creatorPosition ? '📈 Bullish (Up)' : '📉 Bearish (Down)'}
              </span></p>
              <p>Bet Amount: <span className="font-medium text-gray-900">{formData.amount} XTZ</span></p>
              <p>Total Pot: <span className="font-medium text-gray-900">{(parseFloat(formData.amount) * 2).toFixed(3)} XTZ</span> (after opponent joins)</p>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isPending || isConfirming}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
          >
            {isPending && 'Creating Competition...'}
            {isConfirming && 'Waiting for Confirmation...'}
            {!isPending && !isConfirming && 'Create Competition'}
          </button>

          {/* Transaction Status */}
          {isPending && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-blue-800 text-sm">
                  Transaction submitted. Please confirm in your wallet...
                </p>
              </div>
            </div>
          )}

          {isConfirmed && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <p className="text-green-800 text-sm font-medium">
                    Competition created successfully!
                  </p>
                  <p className="text-green-600 text-xs mt-1">
                    Others can now join your competition
                  </p>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <svg className="h-5 w-5 text-red-500 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-red-800 text-sm font-medium">Failed to create competition</p>
                  <p className="text-red-600 text-xs mt-1">{error.message}</p>
                </div>
              </div>
            </div>
          )}

          {hash && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-gray-700 text-sm mb-2">Transaction Hash:</p>
              <div className="flex items-center space-x-2">
                <code className="text-xs bg-white px-2 py-1 rounded border font-mono">
                  {hash.slice(0, 20)}...
                </code>
                <a
                  href={`https://testnet.explorer.etherlink.com/tx/${hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 text-xs underline"
                >
                  View on Explorer
                </a>
              </div>
            </div>
          )}
        </form>
      )}
    </div>
  )
}
