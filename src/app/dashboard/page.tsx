"use client";
import React from 'react';
import { Play, Star, Bell, Settings, Search, Home, Gamepad2, Store, Library, User, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import NavbarHome from '@/components/navigation/navbarHome';
import FriendsList from '@/containers/dashboard/friendList';
import Sidebar from '@/containers/dashboard/sidebarList';
import { useRouter } from 'next/navigation';

// Sidebar component


// GameItem component
const GameItem = ({
    name,
    category,
    icon,
    className = "",
}: {
    name: string;
    category: string;
    icon: string;
    className?: string;
}) => (
    <div className={`flex items-center p-2 rounded-lg cursor-pointer transition-colors duration-200 bg-black/20 backdrop-blur-md ${className}`}>
        <div className="w-16 h-16 relative mr-4">
            <Image
                src={icon}
                alt={name}
                fill
                className="rounded-md object-cover"
                sizes="64px"
            />
        </div>
        <div className="flex-grow">
            <span className={`text-xs font-bold ${category === 'Most Played' || category === 'Most Recent' ? 'text-blue-400' :
                category === 'Promoted' ? 'text-purple-400' : 'text-green-400'
                }`}>{category}</span>
            <p className="text-white font-semibold">{name}</p>
        </div>
    </div>
);

// Game data with updated betting-style names
const games = [
    {
        name: "Volley Showdown",
        category: "Most Played",
        icon: "https://i.pinimg.com/1200x/3d/94/73/3d9473b792fe7e2d75ea6f390523a55d.jpg",
    },
    {
        name: "Marathon MasterBet",
        category: "Most Recent",
        icon: "https://i.pinimg.com/1200x/db/9e/8d/db9e8dde16c4c305067c04d9c264052e.jpg",
    },
    {
        name: "Boxing Duel Royale",
        category: "Promoted",
        icon: "https://i.pinimg.com/736x/54/0f/9c/540f9c86e29181ba465d3f67f8c5b6e8.jpg",
    },
    {
        name: "Basket Battle",
        category: "Promoted",
        icon: "https://i.pinimg.com/736x/60/4d/b6/604db60f244927d673121311620dcc89.jpg",
    },
    {
        name: "Ping Pong Clash",
        category: "Trending",
        icon: "https://i.pinimg.com/1200x/60/89/6b/60896b11be6b8da38aff2f9e3b5f4b67.jpg",
    },
    {
        name: "Sprint Showdown",
        category: "Trending",
        icon: "https://i.pinimg.com/1200x/5f/b9/5a/5fb95addc099b2c57e313713a404c449.jpg",
    },
];

export default function App() {
    const router = useRouter();
    return (
        <main className="min-h-screen bg-gray-900 text-white font-sans flex">
            {/* Background Image */}
            <div
                className="absolute inset-0 w-full h-full bg-cover bg-center z-0"
                style={{
                    backgroundImage: "url('/assets/backgroundHome.jpg')",
                    opacity: 0.4,
                }}
            ></div>
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-black/30 via-black/10 to-transparent z-0"></div>

            <div className="relative z-10 flex w-full">
                <Sidebar />

                <div className="flex-1 flex flex-col">
                    <NavbarHome />
                    <div className="flex-1 flex items-center justify-between px-12 ml-40">
                        {/* Left Side: Game Info */}
                        <div className="w-1/2 max-w-lg">
                            <Image src="/assets/logoArmWrestling.png" alt="Game Icon" width={200} height={200} />
                            <h1 className="text-6xl font-bold text-white tracking-wider uppercase" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
                                Arm Wrestling Clash
                            </h1>
                            <p className="mt-4 text-gray-300 leading-relaxed max-w-md">
                                Ready to bet on strength? This is the ultimate PvP showdown where coins meet muscle. Join the arena and put your bets where your power is.
                            </p>
                            <div className="mt-8 flex items-center gap-4">
                                <button
                                    className="flex items-center justify-center gap-2 bg-white text-black font-bold py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors duration-300"
                                    onClick={() => router.push('/battle')}
                                >
                                    <Play size={20} />
                                    Play Now
                                </button>
                                <button
                                    className="flex items-center justify-center gap-2 bg-white/20 text-white font-bold py-3 px-6 rounded-lg hover:bg-white/30 backdrop-blur-sm transition-colors duration-300"
                                    onClick={() => router.push('/detail')}
                                >
                                    <Star size={20} />
                                    Game Details
                                </button>
                            </div>
                        </div>

                        {/* Right Side: Game List */}
                        <div className="absolute top-1/2 right-40 transform -translate-y-1/2 w-1/3 max-w-sm  rounded-2xl p-4 space-y-2">
                            {games.map((game, i) => (
                                <GameItem
                                    key={i}
                                    name={game.name}
                                    category={game.category}
                                    icon={game.icon}
                                    className="cover-fill"
                                />
                            ))}
                            <button className="w-full flex items-center justify-center gap-5 py-3 text-gray-300 font-semibold hover:text-white border-2 border-gray-300/20 rounded-lg">
                                DISCOVER MORE
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                <FriendsList />
            </div>
        </main>
    );
}
