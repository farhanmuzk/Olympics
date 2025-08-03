// Profile Page with Smart Contract Integration
"use client";

import React from 'react';
import {
  Wallet,
  Trophy,
  TrendingUp,
  Activity,
  DollarSign,
  Target
} from 'lucide-react';
import NavbarHome from '@/components/navigation/navbarHome';
import Sidebar from '@/containers/dashboard/sidebarList';
import UserCompetitions from '@/components/UserCompetitions';
import UserStats from '@/components/UserStats';
import {
  useUserProfile,
  useUserStats,
  useUserRecentMatches,
} from '@/hooks/useUserProfile';
import { getStatusText, CompetitionStatus } from '@/libs/contracts';

// --- TIPE DATA ---

interface CompetitionData {
  id: number;
  type: 'pvp' | 'multiple';
  data: {
    params?: {
      betAmount: bigint;
    };
    betAmount?: bigint;
    status?: number;
    winner?: string;
    createdAt?: bigint;
    endTime?: bigint;
  };
  createdAt?: bigint;
  endTime?: bigint;
  status?: number;
  winner?: string;
  betAmount?: bigint;
}

// --- KOMPONEN-KOMPONEN UI ---

const SectionHeader = ({ title, actionText = "View All" }: { title: string; actionText?: string }) => (
    <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <button className="text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors">
            {actionText}
        </button>
    </div>
);

const PlayerProfile = () => {
    const userProfile = useUserProfile();
    const userStats = useUserStats(userProfile.address);

    if (!userProfile.isConnected) {
        return (
            <div className="flex flex-col items-center md:items-start">
                <div className="w-32 h-32 bg-gray-700 rounded-full flex items-center justify-center">
                    <Wallet size={48} className="text-gray-400" />
                </div>
                <h1 className="text-2xl font-bold text-white mt-4">Connect Wallet</h1>
                <p className="text-gray-400 text-sm mt-2">Connect your wallet to view profile</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center md:items-start">
            <div className="relative">
                <div className="w-32 h-32 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">
                        {userProfile.address?.slice(2, 4).toUpperCase()}
                    </span>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full flex items-center justify-center">
                    <Activity size={16} className="text-white" />
                </div>
            </div>
            <h1 className="text-4xl font-bold text-white mt-4">
                {userProfile.address?.slice(0, 6)}...{userProfile.address?.slice(-4)}
            </h1>
            <div className="flex items-center gap-4 mt-2 text-gray-400 text-sm">
                <span className="flex items-center gap-1">
                    <Trophy size={14} />
                    {userStats.totalWins} Wins
                </span>
                <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                <span className="flex items-center gap-1">
                    <Target size={14} />
                    {userStats.totalCompetitions} Matches
                </span>
                <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                <span className="flex items-center gap-1">
                    <TrendingUp size={14} />
                    {userStats.winRate.toFixed(1)}% WR
                </span>
            </div>
        </div>
    );
};

const WalletInfoSection = () => {
    const userProfile = useUserProfile();
    const userStats = useUserStats(userProfile.address);

    if (!userProfile.isConnected) {
        return null;
    }

    return (
        <div className="mt-10">
            <h3 className="font-bold text-white mb-4">Wallet & Stats</h3>

            {/* Balance Cards */}
            <div className="grid grid-cols-1 gap-3 mb-6">
                <div className="bg-[#1A1C25] p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-xs">ETH Balance</p>
                            <p className="text-white font-semibold">{userProfile.formattedEthBalance}</p>
                        </div>
                        <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                            <DollarSign size={16} className="text-blue-400" />
                        </div>
                    </div>
                </div>

                <div className="bg-[#1A1C25] p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-xs">USDC Balance</p>
                            <p className="text-white font-semibold">{userProfile.formattedPvpUsdcBalance}</p>
                        </div>
                        <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                            <DollarSign size={16} className="text-green-400" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#1A1C25] p-3 rounded-lg text-center">
                    <p className="text-2xl font-bold text-white">{userStats.totalCreated}</p>
                    <p className="text-gray-400 text-xs">Created</p>
                </div>
                <div className="bg-[#1A1C25] p-3 rounded-lg text-center">
                    <p className="text-2xl font-bold text-white">{userStats.activeCompetitions}</p>
                    <p className="text-gray-400 text-xs">Active</p>
                </div>
            </div>
        </div>
    );
};

const CompetitionRow = ({ competition, userAddress }: {
    competition: CompetitionData;
    userAddress?: string;
}) => {
    // Get status and winner from data or fallback
    const status = competition.data.status ?? competition.status ?? 0;
    const winner = competition.data.winner ?? competition.winner ?? '';

    const isWinner = winner.toLowerCase() === userAddress?.toLowerCase();
    const isFinished = status === CompetitionStatus.Finished;
    const statusText = getStatusText(status);

    return (
        <div className="grid grid-cols-5 items-center text-sm text-gray-300 py-3 border-b border-gray-800">
            <div className="flex items-center gap-3 col-span-2">
                <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center">
                    <Target size={16} className="text-purple-400" />
                </div>
                <div>
                    <span className="text-white">Competition #{competition.id}</span>
                    <p className="text-xs text-gray-500">{competition.type.toUpperCase()}</p>
                </div>
            </div>
            <div className="text-center">
                {competition.type === 'pvp'
                    ? (competition.data.params?.betAmount?.toString().slice(0, 6) || '0')
                    : (competition.data.betAmount?.toString().slice(0, 6) || competition.betAmount?.toString().slice(0, 6) || '0')
                }
            </div>
            <div className="text-center">{statusText}</div>
            <div className={`font-semibold text-center ${
                isFinished
                    ? (isWinner ? 'text-green-400' : 'text-red-400')
                    : 'text-yellow-400'
            }`}>
                {isFinished
                    ? (isWinner ? 'Won' : 'Lost')
                    : 'Active'
                }
            </div>
        </div>
    );
};


// --- KOMPONEN UTAMA HALAMAN ---
export default function ProfilePage() {
  const userProfile = useUserProfile();
  const userStats = useUserStats(userProfile.address);
  const { recentMatches } = useUserRecentMatches(userProfile.address, 5);

  return (
    <div className="bg-[#0F1014] min-h-screen text-white font-sans p-4 sm:p-6 lg:p-8">
      <NavbarHome />
      <Sidebar />
      <div className="max-w-screen-xl mx-auto mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Kolom Kiri */}
          <div className="lg:col-span-4">
            <PlayerProfile />
            <WalletInfoSection />
          </div>

          {/* Kolom Kanan */}
          <div className="lg:col-span-8">
            {/* Competition Stats */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Competition Overview</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-black/20 backdrop-blur-md p-4 rounded-lg flex flex-col items-center justify-center gap-2">
                  <Trophy className="text-white" size={32} />
                  <span className="text-2xl font-bold text-white">{userStats.totalWins}</span>
                  <span className="text-xs text-gray-400">Total Wins</span>
                </div>
                <div className="bg-black/20 backdrop-blur-md p-4 rounded-lg flex flex-col items-center justify-center gap-2">
                  <Target className="text-white" size={32} />
                  <span className="text-2xl font-bold text-white">{userStats.totalCompetitions}</span>
                  <span className="text-xs text-gray-400">Total Matches</span>
                </div>
                <div className="bg-black/20 backdrop-blur-md p-4 rounded-lg flex flex-col items-center justify-center gap-2">
                  <TrendingUp className="text-white" size={32} />
                  <span className="text-2xl font-bold text-white">{userStats.winRate.toFixed(1)}%</span>
                  <span className="text-xs text-gray-400">Win Rate</span>
                </div>
                <div className="bg-black/20 backdrop-blur-md p-4 rounded-lg flex flex-col items-center justify-center gap-2">
                  <DollarSign className="text-white" size={32} />
                  <span className="text-2xl font-bold text-white">{userStats.formattedEarnings.slice(0, 8)}</span>
                  <span className="text-xs text-gray-400">Total Earnings</span>
                </div>
              </div>
            </div>

            {/* Recent Competitions */}
            <div className="mt-10">
              <SectionHeader title="Recent Competitions" />
              <div className="bg-[#1A1C25] p-4 rounded-lg">
                {recentMatches.length > 0 ? (
                  <>
                    <div className="grid grid-cols-5 text-xs text-gray-500 uppercase pb-2 px-2">
                      <span className="col-span-2">Competition</span>
                      <span className="text-center">Bet Amount</span>
                      <span className="text-center">Status</span>
                      <span className="text-center">Result</span>
                    </div>
                    {recentMatches.map((competition, i) => (
                      <CompetitionRow
                        key={i}
                        competition={competition}
                        userAddress={userProfile.address}
                      />
                    ))}
                  </>
                ) : (
                  <div className="text-center py-8">
                    <Target size={48} className="text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">No competitions yet</p>
                    <p className="text-gray-500 text-sm">Create your first competition to get started!</p>
                  </div>
                )}
              </div>
            </div>

            {/* Detailed Statistics */}
            <div className="mt-10">
              <SectionHeader title="Detailed Statistics" />
              <UserStats userAddress={userProfile.address} />
            </div>

            {/* User Competitions */}
            <div className="mt-10">
              <SectionHeader title="My Competitions" />
              <UserCompetitions userAddress={userProfile.address} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
