// components/UserCompetitions.tsx
"use client";

import React, { useState } from 'react';
import { 
  Trophy, 
  Target, 
  Clock, 
  DollarSign, 
  Users, 
  TrendingUp,
  TrendingDown,
  Activity,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { 
  useUserCreatedCompetitions, 
  useUserJoinedCompetitions 
} from '@/hooks/useUserProfile';
import { getStatusText, CompetitionStatus, formatTokenAmount } from '@/libs/contracts';
import { Address } from 'viem';

interface UserCompetitionsProps {
  userAddress?: Address;
}

const UserCompetitions: React.FC<UserCompetitionsProps> = ({ userAddress }) => {
  const [activeTab, setActiveTab] = useState<'created' | 'joined'>('created');
  
  const { pvpCompetitions, multipleCompetitions, totalCreated, isLoading: createdLoading } = 
    useUserCreatedCompetitions(userAddress);
  const { joinedCompetitions, totalJoined, isLoading: joinedLoading } = 
    useUserJoinedCompetitions(userAddress);

  const getStatusIcon = (status: number) => {
    switch (status) {
      case CompetitionStatus.Created:
        return <Clock size={16} className="text-yellow-400" />;
      case CompetitionStatus.Active:
        return <Activity size={16} className="text-blue-400" />;
      case CompetitionStatus.Finished:
        return <CheckCircle size={16} className="text-green-400" />;
      case CompetitionStatus.Cancelled:
        return <XCircle size={16} className="text-red-400" />;
      default:
        return <AlertCircle size={16} className="text-gray-400" />;
    }
  };

  const getResultIcon = (competition: any, userAddress?: string) => {
    if (competition.status !== CompetitionStatus.Finished) return null;
    
    const winner = competition.type === 'pvp' 
      ? competition.data.winner 
      : competition.data.winner;
    
    const isWinner = winner?.toLowerCase() === userAddress?.toLowerCase();
    
    return isWinner 
      ? <TrendingUp size={16} className="text-green-400" />
      : <TrendingDown size={16} className="text-red-400" />;
  };

  const CompetitionCard = ({ competition, isCreator = true }: { 
    competition: any; 
    isCreator?: boolean;
  }) => {
    const status = competition.data.status ?? 0;
    const winner = competition.data.winner ?? '';
    const betAmount = competition.type === 'pvp' 
      ? competition.data.params?.betAmount 
      : competition.data.betAmount;

    return (
      <div className="bg-[#1A1C25] p-4 rounded-lg border border-gray-800 hover:border-gray-700 transition-colors">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
              {competition.type === 'pvp' ? (
                <Users size={20} className="text-purple-400" />
              ) : (
                <Target size={20} className="text-blue-400" />
              )}
            </div>
            <div>
              <h4 className="text-white font-semibold">
                {competition.type === 'pvp' ? 'PvP Competition' : 'Multi Competition'} #{competition.id}
              </h4>
              <p className="text-gray-400 text-sm">
                {isCreator ? 'Created by you' : 'Joined competition'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon(status)}
            {getResultIcon(competition, userAddress)}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-3">
          <div>
            <p className="text-gray-400 text-xs">Bet Amount</p>
            <p className="text-white font-semibold">
              {betAmount ? formatTokenAmount(betAmount).slice(0, 8) : '0'} USDC
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-xs">Status</p>
            <p className="text-white font-semibold">{getStatusText(status)}</p>
          </div>
        </div>

        {competition.type === 'pvp' && (
          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <p className="text-gray-400 text-xs">Token A</p>
              <p className="text-white text-sm">{competition.data.params?.tokenA || 'N/A'}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs">Token B</p>
              <p className="text-white text-sm">{competition.data.params?.tokenB || 'N/A'}</p>
            </div>
          </div>
        )}

        {competition.type === 'multiple' && (
          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <p className="text-gray-400 text-xs">Players</p>
              <p className="text-white text-sm">
                {competition.data.currentPlayers || 0}/{competition.data.maxPlayers || 0}
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-xs">Total Pot</p>
              <p className="text-white text-sm">
                {competition.data.totalPot ? formatTokenAmount(competition.data.totalPot).slice(0, 8) : '0'} USDC
              </p>
            </div>
          </div>
        )}

        {status === CompetitionStatus.Finished && winner && (
          <div className="mt-3 p-2 bg-gray-800/50 rounded">
            <p className="text-gray-400 text-xs">Winner</p>
            <p className="text-white text-sm font-mono">
              {winner.slice(0, 6)}...{winner.slice(-4)}
            </p>
          </div>
        )}

        <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
          <span>Created: {new Date(Number(competition.data.createdAt || 0) * 1000).toLocaleDateString()}</span>
          {competition.data.endTime && (
            <span>Ends: {new Date(Number(competition.data.endTime) * 1000).toLocaleDateString()}</span>
          )}
        </div>
      </div>
    );
  };

  if (!userAddress) {
    return (
      <div className="text-center py-8">
        <Target size={48} className="text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400">Connect wallet to view competitions</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-[#1A1C25] p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('created')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'created'
              ? 'bg-purple-500 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Created ({totalCreated})
        </button>
        <button
          onClick={() => setActiveTab('joined')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'joined'
              ? 'bg-purple-500 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Joined ({totalJoined})
        </button>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {activeTab === 'created' && (
          <>
            {createdLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto"></div>
                <p className="text-gray-400 mt-2">Loading competitions...</p>
              </div>
            ) : (
              <>
                {[...pvpCompetitions, ...multipleCompetitions].length > 0 ? (
                  <div className="grid gap-4">
                    {[...pvpCompetitions, ...multipleCompetitions].map((competition, index) => (
                      <CompetitionCard 
                        key={`${competition.type}-${competition.id}-${index}`} 
                        competition={competition} 
                        isCreator={true}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Trophy size={48} className="text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">No competitions created yet</p>
                    <p className="text-gray-500 text-sm">Create your first competition to get started!</p>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {activeTab === 'joined' && (
          <>
            {joinedLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto"></div>
                <p className="text-gray-400 mt-2">Loading competitions...</p>
              </div>
            ) : (
              <>
                {joinedCompetitions.length > 0 ? (
                  <div className="grid gap-4">
                    {joinedCompetitions.map((competition, index) => (
                      <CompetitionCard 
                        key={`joined-${competition.id}-${index}`} 
                        competition={competition} 
                        isCreator={false}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Users size={48} className="text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">No competitions joined yet</p>
                    <p className="text-gray-500 text-sm">Join a competition to start playing!</p>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default UserCompetitions;
