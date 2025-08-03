// GameDetail.tsx
"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Eye,
  ThumbsUp,
  Play,
  Pause,
  Volume2,
  Maximize,
  Settings,
  Users,
  Send,
  Radio,
  MoreVertical,
  ChevronRight
} from 'lucide-react';

// --- TIPE DATA & DATA CONTOH ---

type Stream = {
  title: string;
  category: string;
  viewers: string;
  thumbnail: string;
  duration?: string;
};

type ChatMessage = {
  user: {
    name: string;
    avatar: string;
  };
  message: string;
};

const upNextData: Stream[] = [
  { title: 'Alan Wake 2', category: '85:32', viewers: '43,128 views', thumbnail: '/images/thumb-alan-wake.jpg' },
  { title: 'Cyberpunk', category: '23:54', viewers: '12,439 views', thumbnail: '/images/thumb-cyberpunk.jpg' },
  { title: 'League of Legends', category: '85:33', viewers: '165,883 views', thumbnail: '/images/thumb-lol.jpg' },
];

const recommendedData: Stream[] = [
    { title: 'Live from Mexico / 2021', category: 'Alison French', viewers: '104k viewers', thumbnail: '/images/rec-1.jpg', duration: '1 week ago' },
    { title: 'Game streamer', category: 'Mary Barnett', viewers: '12m viewers', thumbnail: '/images/rec-2.jpg', duration: '2 week ago' },
    { title: 'E-sports and tech', category: 'David Warren', viewers: '1m viewers', thumbnail: '/images/rec-3.jpg', duration: '1 day ago' },
    { title: 'Techlive', category: 'Martin Quinn', viewers: '12m viewers', thumbnail: '/images/rec-4.jpg', duration: '4 days ago' },
    { title: 'Figma top 10 tips', category: 'Mary Cooper', viewers: '12m viewers', thumbnail: '/images/rec-5.jpg', duration: '1 week ago' },
    { title: 'Special B-day podcast', category: 'Susan Stewart', viewers: '3m viewers', thumbnail: '/images/rec-6.jpg', duration: '3 hours ago' },
];

const chatData: ChatMessage[] = [
  { user: { name: 'user123', avatar: '/images/avatar-1.jpg' }, message: 'WOOOOOOW where\'s the fire??🔥🔥' },
  { user: { name: 'gamerX', avatar: '/images/avatar-2.jpg' }, message: 'LETS GO Helen!!!! 🚀' },
  { user: { name: 'dev_dude', avatar: '/images/avatar-3.jpg' }, message: 'GAWD DAMN' },
  { user: { name: 'watcher', avatar: '/images/avatar-4.jpg' }, message: 'This is a good morning. A DAMN good morning.' },
];

// --- KOMPONEN-KOMPONEN UI ---



const VideoPlayer = () => (
  <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden flex items-center justify-center">
    {/* Blur background image */}
    <Image src="/assets/backgroundHome.jpg" layout="fill" objectFit="cover" alt="Wukong Gameplay" className="blur-md scale-105" />
    {/* Button di tengah */}
    <button className="absolute z-10 flex flex-col items-center justify-center cursor-pointer px-8 py-5 rounded-2xl bg-black/80 hover:bg-black/90 shadow-xl transition-all duration-200">
      <Play size={40} className="text-white mb-2 animate-pulse" />
      <span className="text-lg font-bold text-white">Watch Live Match</span>
    </button>
  </div>
);

const UpNextCard = ({ stream }: { stream: Stream }) => (
    <div className="flex gap-4 items-center p-2 rounded-lg hover:bg-gray-700/50 cursor-pointer transition-colors bg-black/20 backdrop-blur-md">
        <Image src={stream.thumbnail} width={120} height={68} alt={stream.title} className="rounded-md aspect-video object-cover" />
        <div>
            <p className="font-semibold text-white">{stream.title}</p>
            <p className="text-sm text-gray-400">{stream.category}</p>
            <p className="text-xs text-gray-500">{stream.viewers}</p>
        </div>
    </div>
);

const LiveChat = () => (
    <div className="bg-black/20 backdrop-blur-md rounded-lg flex flex-col h-full">
        <div className="p-4 border-b border-gray-700 flex justify-between items-center">
            <h3 className="font-semibold text-white">Live Chat</h3>
            <Users size={20} className="text-gray-400" />
        </div>
        <div className="flex-grow p-4 space-y-4 overflow-y-auto">
            {chatData.map((chat, i) => (
                <div key={i} className="flex items-start gap-3">
                    <Image src={chat.user.avatar} width={32} height={32} alt={chat.user.name} className="rounded-full" />
                    <p className="text-sm text-gray-300"><span className="font-semibold text-gray-500 mr-2">{chat.user.name}:</span>{chat.message}</p>
                </div>
            ))}
        </div>
        <div className="p-4 mt-auto border-t border-gray-700">
            <div className="flex items-center bg-gray-800 rounded-lg">
                <input type="text" placeholder="Send a message" className="bg-transparent w-full p-3 text-white focus:outline-none" />
                <button className="p-3 text-gray-400 hover:text-white">
                    <Send size={20} />
                </button>
            </div>
        </div>
    </div>
);

const RecommendedCard = ({ stream }: { stream: Stream }) => (
    <div className="w-full">
        <Image src={stream.thumbnail} width={320} height={180} alt={stream.title} className="w-full rounded-lg aspect-video object-cover" />
        <div className="flex gap-3 mt-3">
            <Image src="/images/avatar-rec.jpg" width={36} height={36} alt={stream.category} className="rounded-full" />
            <div>
                <h4 className="font-semibold text-white leading-tight">{stream.title}</h4>
                <p className="text-sm text-gray-400">{stream.category}</p>
                <p className="text-xs text-gray-500">{stream.viewers} • {stream.duration}</p>
            </div>
        </div>
    </div>
);

// --- KOMPONEN UTAMA HALAMAN ---
export default function HeaderGames() {
  return (
    <div className="bg-[#18181B] min-h-fit text-white font-sans p-4 lg:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Konten Utama (Playlist & Player) */}
        <div className="lg:col-span-9 flex flex-col md:flex-row gap-6">
            {/* Playlist "Up Next" */}
            <div className="w-full md:w-1/3 lg:w-1/4  backdrop-blur-md p-4 rounded-lg">
                <h3 className="font-semibold mb-4">Next Match</h3>
                <div className="space-y-2">
                    {upNextData.map(stream => <UpNextCard key={stream.title} stream={stream} />)}
                </div>
            </div>
            {/* Pemutar Video */}
            <div className="w-full md:w-2/3 lg:w-3/4">
                <VideoPlayer />
            </div>
        </div>

        {/* Obrolan Langsung */}
        <div className="lg:col-span-3">
            <LiveChat />
        </div>
      </div>
    </div>
  );
}
