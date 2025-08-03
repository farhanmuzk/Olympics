// components/CreateBattleModal.tsx
"use client";

import React, { useState, useEffect } from 'react';
import {
  X,
  Sword,
  Users,
  TrendingUp,
  TrendingDown,
  Clock,
  DollarSign,
  Zap,
  Target,
  AlertCircle,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { useAccount } from 'wagmi';
import { usePvPCompetition, useMultipleCompetition } from '@/libs/contracts';
import { toast } from 'react-hot-toast';

interface CreateBattleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type BattleType = 'pvp' | 'multiple' | null;

interface PvPFormData {
  tokenA: string;
  duration: string;
  position: boolean;
  amount: string;
}

interface MultipleFormData {
  duration: string;
  amount: string;
  maxPlayers: string;
  token: string;
  position: boolean;
}

const CreateBattleModal: React.FC<CreateBattleModalProps> = ({ isOpen, onClose }) => {
  const { isConnected } = useAccount();
  const [battleType, setBattleType] = useState<BattleType>(null);
  const [step, setStep] = useState<'select' | 'form'>('select');

  // PvP Competition hooks
  const pvpCompetition = usePvPCompetition();

  // Multiple Competition hooks
  const multipleCompetition = useMultipleCompetition();

  // Form states
  const [pvpForm, setPvpForm] = useState<PvPFormData>({
    tokenA: 'BTC',
    duration: '3600', // 1 hour in seconds
    position: true, // true = bullish, false = bearish
    amount: '0.01'
  });

  const [multipleForm, setMultipleForm] = useState<MultipleFormData>({
    duration: '7200', // 2 hours in seconds
    amount: '0.01',
    maxPlayers: '5',
    token: 'BTC',
    position: true
  });

  // Reset modal state when closed
  useEffect(() => {
    if (!isOpen) {
      setBattleType(null);
      setStep('select');
    }
  }, [isOpen]);

  // Handle successful transaction
  useEffect(() => {
    if (pvpCompetition.isConfirmed || multipleCompetition.isConfirmed) {
      toast.success('Battle created successfully!');
      onClose();
    }
  }, [pvpCompetition.isConfirmed, multipleCompetition.isConfirmed, onClose]);

  // Handle errors
  useEffect(() => {
    if (pvpCompetition.hash && !pvpCompetition.isPending && !pvpCompetition.isConfirming && !pvpCompetition.isConfirmed) {
      toast.error('Transaction failed. Please try again.');
    }
    if (multipleCompetition.hash && !multipleCompetition.isPending && !multipleCompetition.isConfirming && !multipleCompetition.isConfirmed) {
      toast.error('Transaction failed. Please try again.');
    }
  }, [pvpCompetition, multipleCompetition]);

  const handlePvPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      toast.error('Please connect your wallet first');
      return;
    }

    try {
      pvpCompetition.createCompetition(
        pvpForm.tokenA,
        parseInt(pvpForm.duration),
        pvpForm.position,
        pvpForm.amount,
        pvpForm.amount // value for payable function
      );
    } catch (error) {
      console.error('Error creating PvP competition:', error);
      toast.error('Failed to create battle');
    }
  };

  const handleMultipleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      toast.error('Please connect your wallet first');
      return;
    }

    try {
      multipleCompetition.createCompetition(
        parseInt(multipleForm.duration),
        multipleForm.amount,
        parseInt(multipleForm.maxPlayers),
        multipleForm.token,
        multipleForm.position,
        multipleForm.amount // value for payable function
      );
    } catch (error) {
      console.error('Error creating multiple competition:', error);
      toast.error('Failed to create battle');
    }
  };

  const formatDuration = (seconds: string) => {
    const hours = parseInt(seconds) / 3600;
    return hours >= 1 ? `${hours}h` : `${parseInt(seconds) / 60}m`;
  };

  const tokenOptions = [
    { value: 'BTC', label: 'Bitcoin', icon: '₿' },
    { value: 'ETH', label: 'Ethereum', icon: 'Ξ' },
    { value: 'SOL', label: 'Solana', icon: '◎' },
    { value: 'ADA', label: 'Cardano', icon: '₳' },
    { value: 'DOT', label: 'Polkadot', icon: '●' },
    { value: 'AVAX', label: 'Avalanche', icon: '▲' }
  ];

  const durationOptions = [
    { value: '1800', label: '30 minutes' },
    { value: '3600', label: '1 hour' },
    { value: '7200', label: '2 hours' },
    { value: '14400', label: '4 hours' },
    { value: '86400', label: '24 hours' }
  ];

  const amountOptions = ['0.01', '0.05', '0.1', '0.5', '1.0'];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#0F1014] rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto border border-gray-800">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Sword className="text-white" size={20} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Create Battle</h2>
              <p className="text-gray-400 text-sm">Start a new price prediction battle</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 'select' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-6 text-center">Choose Battle Type</h3>

              {/* PvP Battle Option */}
              <div
                onClick={() => {
                  setBattleType('pvp');
                  setStep('form');
                }}
                className="group cursor-pointer bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl p-6 hover:from-blue-500/20 hover:to-purple-500/20 hover:border-blue-500/40 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Sword className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-white mb-2">PvP Battle (1 vs 1)</h4>
                    <p className="text-gray-400 text-sm">Challenge another player in a head-to-head price prediction battle</p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Target size={12} />
                        Direct Competition
                      </span>
                      <span className="flex items-center gap-1">
                        <Zap size={12} />
                        Winner Takes All
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Multiple Battle Option */}
              <div
                onClick={() => {
                  setBattleType('multiple');
                  setStep('form');
                }}
                className="group cursor-pointer bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl p-6 hover:from-green-500/20 hover:to-emerald-500/20 hover:border-green-500/40 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Users className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-white mb-2">Group Battle (Multi-player)</h4>
                    <p className="text-gray-400 text-sm">Create a battle room where multiple players can join and compete</p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Users size={12} />
                        Up to 10 Players
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign size={12} />
                        Shared Prize Pool
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 'form' && battleType === 'pvp' && (
            <div>
              <div className="flex items-center gap-2 mb-6">
                <button
                  onClick={() => setStep('select')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  ← Back
                </button>
                <h3 className="text-lg font-semibold text-white">PvP Battle Setup</h3>
              </div>

              <form onSubmit={handlePvPSubmit} className="space-y-6">
                {/* Token Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Select Token to Predict
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {tokenOptions.map((token) => (
                      <button
                        key={token.value}
                        type="button"
                        onClick={() => setPvpForm(prev => ({ ...prev, tokenA: token.value }))}
                        className={`p-3 rounded-lg border transition-all ${
                          pvpForm.tokenA === token.value
                            ? 'bg-blue-500/20 border-blue-500 text-white'
                            : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        <div className="text-lg mb-1">{token.icon}</div>
                        <div className="text-xs">{token.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Battle Duration
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {durationOptions.map((duration) => (
                      <button
                        key={duration.value}
                        type="button"
                        onClick={() => setPvpForm(prev => ({ ...prev, duration: duration.value }))}
                        className={`p-3 rounded-lg border transition-all ${
                          pvpForm.duration === duration.value
                            ? 'bg-purple-500/20 border-purple-500 text-white'
                            : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        <Clock size={16} className="mx-auto mb-1" />
                        <div className="text-sm">{duration.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Position */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Your Prediction
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPvpForm(prev => ({ ...prev, position: true }))}
                      className={`p-4 rounded-lg border transition-all ${
                        pvpForm.position
                          ? 'bg-green-500/20 border-green-500 text-white'
                          : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                      }`}
                    >
                      <TrendingUp size={24} className="mx-auto mb-2" />
                      <div className="font-semibold">Bullish</div>
                      <div className="text-xs opacity-75">Price will go UP</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPvpForm(prev => ({ ...prev, position: false }))}
                      className={`p-4 rounded-lg border transition-all ${
                        !pvpForm.position
                          ? 'bg-red-500/20 border-red-500 text-white'
                          : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                      }`}
                    >
                      <TrendingDown size={24} className="mx-auto mb-2" />
                      <div className="font-semibold">Bearish</div>
                      <div className="text-xs opacity-75">Price will go DOWN</div>
                    </button>
                  </div>
                </div>

                {/* Bet Amount */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Bet Amount (ETH)
                  </label>
                  <div className="grid grid-cols-5 gap-2 mb-3">
                    {amountOptions.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setPvpForm(prev => ({ ...prev, amount }))}
                        className={`p-2 rounded-lg border text-sm transition-all ${
                          pvpForm.amount === amount
                            ? 'bg-yellow-500/20 border-yellow-500 text-white'
                            : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        {amount} ETH
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    step="0.001"
                    min="0.001"
                    value={pvpForm.amount}
                    onChange={(e) => setPvpForm(prev => ({ ...prev, amount: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
                    placeholder="Custom amount"
                  />
                </div>

                {/* Summary */}
                <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700">
                  <h4 className="text-white font-semibold mb-3">Battle Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Token:</span>
                      <span className="text-white">{pvpForm.tokenA}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration:</span>
                      <span className="text-white">{formatDuration(pvpForm.duration)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Your Position:</span>
                      <span className={pvpForm.position ? 'text-green-400' : 'text-red-400'}>
                        {pvpForm.position ? 'Bullish 📈' : 'Bearish 📉'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Your Bet:</span>
                      <span className="text-white">{pvpForm.amount} ETH</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span className="text-gray-400">Total Prize Pool:</span>
                      <span className="text-yellow-400">{(parseFloat(pvpForm.amount) * 2).toFixed(3)} ETH</span>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!isConnected || pvpCompetition.isPending || pvpCompetition.isConfirming}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {pvpCompetition.isPending && <Loader2 size={20} className="animate-spin" />}
                  {pvpCompetition.isConfirming && <CheckCircle size={20} />}
                  {!pvpCompetition.isPending && !pvpCompetition.isConfirming && <Sword size={20} />}

                  {pvpCompetition.isPending && 'Creating Battle...'}
                  {pvpCompetition.isConfirming && 'Confirming...'}
                  {!pvpCompetition.isPending && !pvpCompetition.isConfirming && 'Create PvP Battle'}
                </button>

                {!isConnected && (
                  <div className="flex items-center gap-2 text-yellow-400 text-sm">
                    <AlertCircle size={16} />
                    Please connect your wallet to create a battle
                  </div>
                )}
              </form>
            </div>
          )}

          {step === 'form' && battleType === 'multiple' && (
            <div>
              <div className="flex items-center gap-2 mb-6">
                <button
                  onClick={() => setStep('select')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  ← Back
                </button>
                <h3 className="text-lg font-semibold text-white">Group Battle Setup</h3>
              </div>

              <form onSubmit={handleMultipleSubmit} className="space-y-6">
                {/* Token Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Select Token to Predict
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {tokenOptions.map((token) => (
                      <button
                        key={token.value}
                        type="button"
                        onClick={() => setMultipleForm(prev => ({ ...prev, token: token.value }))}
                        className={`p-3 rounded-lg border transition-all ${
                          multipleForm.token === token.value
                            ? 'bg-green-500/20 border-green-500 text-white'
                            : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        <div className="text-lg mb-1">{token.icon}</div>
                        <div className="text-xs">{token.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Battle Duration
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {durationOptions.map((duration) => (
                      <button
                        key={duration.value}
                        type="button"
                        onClick={() => setMultipleForm(prev => ({ ...prev, duration: duration.value }))}
                        className={`p-3 rounded-lg border transition-all ${
                          multipleForm.duration === duration.value
                            ? 'bg-emerald-500/20 border-emerald-500 text-white'
                            : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        <Clock size={16} className="mx-auto mb-1" />
                        <div className="text-sm">{duration.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Max Players */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Maximum Players
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {['3', '5', '8', '10'].map((players) => (
                      <button
                        key={players}
                        type="button"
                        onClick={() => setMultipleForm(prev => ({ ...prev, maxPlayers: players }))}
                        className={`p-3 rounded-lg border transition-all ${
                          multipleForm.maxPlayers === players
                            ? 'bg-blue-500/20 border-blue-500 text-white'
                            : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        <Users size={16} className="mx-auto mb-1" />
                        <div className="text-sm">{players} Players</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Position */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Your Prediction
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setMultipleForm(prev => ({ ...prev, position: true }))}
                      className={`p-4 rounded-lg border transition-all ${
                        multipleForm.position
                          ? 'bg-green-500/20 border-green-500 text-white'
                          : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                      }`}
                    >
                      <TrendingUp size={24} className="mx-auto mb-2" />
                      <div className="font-semibold">Bullish</div>
                      <div className="text-xs opacity-75">Price will go UP</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMultipleForm(prev => ({ ...prev, position: false }))}
                      className={`p-4 rounded-lg border transition-all ${
                        !multipleForm.position
                          ? 'bg-red-500/20 border-red-500 text-white'
                          : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                      }`}
                    >
                      <TrendingDown size={24} className="mx-auto mb-2" />
                      <div className="font-semibold">Bearish</div>
                      <div className="text-xs opacity-75">Price will go DOWN</div>
                    </button>
                  </div>
                </div>

                {/* Bet Amount */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Bet Amount per Player (ETH)
                  </label>
                  <div className="grid grid-cols-5 gap-2 mb-3">
                    {amountOptions.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setMultipleForm(prev => ({ ...prev, amount }))}
                        className={`p-2 rounded-lg border text-sm transition-all ${
                          multipleForm.amount === amount
                            ? 'bg-yellow-500/20 border-yellow-500 text-white'
                            : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        {amount} ETH
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    step="0.001"
                    min="0.001"
                    value={multipleForm.amount}
                    onChange={(e) => setMultipleForm(prev => ({ ...prev, amount: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
                    placeholder="Custom amount"
                  />
                </div>

                {/* Summary */}
                <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700">
                  <h4 className="text-white font-semibold mb-3">Battle Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Token:</span>
                      <span className="text-white">{multipleForm.token}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration:</span>
                      <span className="text-white">{formatDuration(multipleForm.duration)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Max Players:</span>
                      <span className="text-white">{multipleForm.maxPlayers} players</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Your Position:</span>
                      <span className={multipleForm.position ? 'text-green-400' : 'text-red-400'}>
                        {multipleForm.position ? 'Bullish 📈' : 'Bearish 📉'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Bet per Player:</span>
                      <span className="text-white">{multipleForm.amount} ETH</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span className="text-gray-400">Max Prize Pool:</span>
                      <span className="text-yellow-400">
                        {(parseFloat(multipleForm.amount) * parseInt(multipleForm.maxPlayers)).toFixed(3)} ETH
                      </span>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!isConnected || multipleCompetition.isPending || multipleCompetition.isConfirming}
                  className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {multipleCompetition.isPending && <Loader2 size={20} className="animate-spin" />}
                  {multipleCompetition.isConfirming && <CheckCircle size={20} />}
                  {!multipleCompetition.isPending && !multipleCompetition.isConfirming && <Users size={20} />}

                  {multipleCompetition.isPending && 'Creating Battle...'}
                  {multipleCompetition.isConfirming && 'Confirming...'}
                  {!multipleCompetition.isPending && !multipleCompetition.isConfirming && 'Create Group Battle'}
                </button>

                {!isConnected && (
                  <div className="flex items-center gap-2 text-yellow-400 text-sm">
                    <AlertCircle size={16} />
                    Please connect your wallet to create a battle
                  </div>
                )}
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateBattleModal;
