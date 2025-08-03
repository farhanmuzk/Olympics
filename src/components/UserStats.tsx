// components/UserStats.tsx
"use client";

import React from 'react';
import {
  Trophy,
  Target,
  TrendingUp,
  DollarSign,
  Activity,
  Award,
  Zap,
  BarChart3,
  PieChart,
  Calendar
} from 'lucide-react';
import { useUserStats } from '@/hooks/useUserProfile';
import { Address } from 'viem';

interface UserStatsProps {
  userAddress?: Address;
}

const UserStats: React.FC<UserStatsProps> = ({ userAddress }) => {
  const stats = useUserStats(userAddress);

  if (!userAddress) {
    return (
      <div className="text-center py-8">
        <BarChart3 size={48} className="text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400">Connect wallet to view statistics</p>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Competitions',
      value: stats.totalCompetitions,
      icon: Target,
      color: 'blue',
      description: 'All competitions participated'
    },
    {
      title: 'Total Wins',
      value: stats.totalWins,
      icon: Trophy,
      color: 'yellow',
      description: 'Competitions won'
    },
    {
      title: 'Total Losses',
      value: stats.totalLosses,
      icon: Activity,
      color: 'red',
      description: 'Competitions lost'
    },
    {
      title: 'Win Rate',
      value: `${stats.winRate.toFixed(1)}%`,
      icon: TrendingUp,
      color: 'green',
      description: 'Success percentage'
    },
    {
      title: 'Total Earnings',
      value: `${stats.formattedEarnings.slice(0, 10)}`,
      icon: DollarSign,
      color: 'purple',
      description: 'USDC earned from wins',
      suffix: 'USDC'
    },
    {
      title: 'Total Bet Amount',
      value: `${stats.formattedBetAmount.slice(0, 10)}`,
      icon: Zap,
      color: 'orange',
      description: 'Total USDC wagered',
      suffix: 'USDC'
    },
    {
      title: 'Created Competitions',
      value: stats.totalCreated,
      icon: Award,
      color: 'pink',
      description: 'Competitions you created'
    },
    {
      title: 'Active Competitions',
      value: stats.activeCompetitions,
      icon: Activity,
      color: 'cyan',
      description: 'Currently ongoing'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      yellow: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      red: 'bg-red-500/20 text-red-400 border-red-500/30',
      green: 'bg-green-500/20 text-green-400 border-green-500/30',
      purple: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      orange: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      pink: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
      cyan: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getIconColorClasses = (color: string) => {
    const colors = {
      blue: 'text-blue-400',
      yellow: 'text-yellow-400',
      red: 'text-red-400',
      green: 'text-green-400',
      purple: 'text-purple-400',
      orange: 'text-orange-400',
      pink: 'text-pink-400',
      cyan: 'text-cyan-400',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div
              key={index}
              className={`p-4 rounded-lg bg-black/20 backdrop-blur-md hover:scale-105 transition-transform duration-200`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p className="text-gray-400 text-xs font-medium">{stat.title}</p>
                  <div className="flex items-baseline gap-1 mt-1">
                    <p className="text-white text-2xl font-bold">{stat.value}</p>
                    {stat.suffix && (
                      <span className="text-gray-400 text-xs">{stat.suffix}</span>
                    )}
                  </div>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getColorClasses(stat.color)}`}>
                  <IconComponent size={20} className={getIconColorClasses(stat.color)} />
                </div>
              </div>
              <p className="text-gray-500 text-xs">{stat.description}</p>
            </div>
          );
        })}
      </div>

      {/* Performance Summary */}
      <div className="bg-black/20 backdrop-blur-md p-6 rounded-lg border border-gray-800">
        <div className="flex items-center gap-3 mb-4">
          <PieChart className="text-purple-400" size={24} />
          <h3 className="text-xl font-bold text-white">Performance Summary</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Win Rate Progress */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Win Rate</span>
              <span className="text-white font-semibold">{stats.winRate.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-green-500 to-emerald-400 h-2 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(stats.winRate, 100)}%` }}
              ></div>
            </div>
          </div>

          {/* Activity Level */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Activity Level</span>
              <span className="text-white font-semibold">
                {stats.totalCompetitions > 10 ? 'High' : stats.totalCompetitions > 5 ? 'Medium' : 'Low'}
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min((stats.totalCompetitions / 20) * 100, 100)}%`
                }}
              ></div>
            </div>
          </div>

          {/* Profit Ratio */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Profit Ratio</span>
              <span className="text-white font-semibold">
                {stats.totalBetAmount > 0
                  ? `${((Number(stats.totalEarnings) / Number(stats.totalBetAmount)) * 100).toFixed(1)}%`
                  : '0%'
                }
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-purple-500 to-pink-400 h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(stats.totalBetAmount > 0
                    ? ((Number(stats.totalEarnings) / Number(stats.totalBetAmount)) * 100)
                    : 0, 100)}%`
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Quick Insights */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-800/50 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="text-blue-400" size={16} />
              <span className="text-gray-400 text-sm">Competition Activity</span>
            </div>
            <p className="text-white text-sm">
              {stats.activeCompetitions > 0
                ? `You have ${stats.activeCompetitions} active competition${stats.activeCompetitions > 1 ? 's' : ''}`
                : 'No active competitions'
              }
            </p>
          </div>

          <div className="bg-gray-800/50 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Award className="text-yellow-400" size={16} />
              <span className="text-gray-400 text-sm">Achievement Level</span>
            </div>
            <p className="text-white text-sm">
              {stats.totalWins >= 10
                ? 'Expert Competitor'
                : stats.totalWins >= 5
                ? 'Experienced Player'
                : stats.totalWins >= 1
                ? 'Rising Star'
                : 'Newcomer'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserStats;
