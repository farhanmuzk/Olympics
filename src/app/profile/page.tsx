// GameDetail.tsx
"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Download,
  Twitter,
  Twitch,
  Youtube,
  Star
} from 'lucide-react';
import NavbarHome from '@/components/navigation/navbarHome';
import Sidebar from '@/containers/dashboard/sidebarList';

// --- TIPE DATA & DATA CONTOH ---

type Achievement = {
  title: string;
  date: string;
  icon: string;
};

type Match = {
  agent: { name: string; image: string; };
  kills: number;
  deaths: number;
  result: 'Victory' | 'Defeat';
  matchId: string;
};

const achievementsData: Achievement[] = [
  { title: 'Achievement Title', date: 'April 29, 2022', icon: '/images/achieve-icon.png' },
  { title: 'Achievement Title', date: 'April 29, 2022', icon: '/images/achieve-icon.png' },
  { title: 'Achievement Title', date: 'April 29, 2022', icon: '/images/achieve-icon.png' },
  { title: 'Achievement Title', date: 'April 29, 2022', icon: '/images/achieve-icon.png' },
];

const recentMatchesData: Match[] = [
  { agent: { name: 'AgentName', image: '/images/agent-avatar.png' }, kills: 12, deaths: 2, result: 'Victory', matchId: '2022040501' },
  { agent: { name: 'AgentName', image: '/images/agent-avatar.png' }, kills: 12, deaths: 2, result: 'Victory', matchId: '2022040501' },
  { agent: { name: 'AgentName', image: '/images/agent-avatar.png' }, kills: 12, deaths: 2, result: 'Victory', matchId: '2022040501' },
  { agent: { name: 'AgentName', image: '/images/agent-avatar.png' }, kills: 12, deaths: 2, result: 'Victory', matchId: '2022040501' },
];

const gameIcons = [
    { name: 'Valorant', icon: '/images/icon-valorant.svg', rank: '#320' },
    { name: 'League of Legends', icon: '/images/icon-lol.svg', rank: '#890' },
    { name: 'Apex Legends', icon: '/images/icon-apex.svg', rank: '#120' },
    { name: 'Another Game', icon: '/images/icon-csgo.svg', rank: '#520' },
];

// --- KOMPONEN-KOMPONEN UI ---

const SectionHeader = ({ title, actionText = "View All" }: { title: string; actionText?: string }) => (
    <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <button className="text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors">
            {actionText}
        </button>
    </div>
);

const PlayerProfile = () => (
    <div className="flex flex-col items-center md:items-start">
        <Image src="/images/player-avatar.jpg" width={120} height={120} alt="Old Morty" className="rounded-full border-4 border-gray-700" />
        <h1 className="text-4xl font-bold text-white mt-4">Old Morty</h1>
        <div className="flex items-center gap-4 mt-2 text-gray-400 text-sm">
            <span>#332</span>
            <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
            <span>#151</span>
            <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
            <span>#12</span>
        </div>
    </div>
);

const AboutSection = () => (
    <div className="mt-10">
        <h3 className="font-bold text-white mb-3">About me</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
            There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
        </p>
    </div>
);

const MatchRow = ({ match }: { match: Match }) => (
    <div className="grid grid-cols-5 items-center text-sm text-gray-300 py-3 border-b border-gray-800">
        <div className="flex items-center gap-3 col-span-2">
            <Image src={match.agent.image} width={32} height={32} alt={match.agent.name} className="rounded-full" />
            <span>{match.agent.name}</span>
        </div>
        <div className="text-center">{match.kills}</div>
        <div className="text-center">{match.deaths}</div>
        <div className={`font-semibold text-center ${match.result === 'Victory' ? 'text-green-400' : 'text-red-400'}`}>
            {match.result}
        </div>
    </div>
);


// --- KOMPONEN UTAMA HALAMAN ---
export default function GameDetailPage() {
  return (
    <div className="bg-[#0F1014] min-h-screen text-white font-sans p-4 sm:p-6 lg:p-8">
    <NavbarHome />
    <Sidebar />
      <div className="max-w-screen-xl mx-auto mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Kolom Kiri */}
            <div className="lg:col-span-4">
                <PlayerProfile />
                <AboutSection />
            </div>

            {/* Kolom Kanan */}
            <div className="lg:col-span-8">
                {/* My Games */}
                <div>
                    <h3 className="text-xl font-bold text-white mb-4">My Games</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {gameIcons.map(game => (
                            <div key={game.name} className="bg-[#1A1C25] p-4 rounded-lg flex flex-col items-center justify-center gap-2">
                                <Image src={game.icon} width={40} height={40} alt={game.name} />
                                <span className="text-xs text-gray-400">{game.rank}</span>
                            </div>
                        ))}
                    </div>
                </div>


                {/* Recent Matches */}
                <div className="mt-10">
                    <SectionHeader title="Recent matches" />
                    <div className="bg-[#1A1C25] p-4 rounded-lg">
                        <div className="grid grid-cols-5 text-xs text-gray-500 uppercase pb-2 px-2">
                            <span className="col-span-2">Agent</span>
                            <span className="text-center">Kills</span>
                            <span className="text-center">Deaths</span>
                            <span className="text-center">Result</span>
                        </div>
                        {recentMatchesData.map((match, i) => <MatchRow key={i} match={match} />)}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
