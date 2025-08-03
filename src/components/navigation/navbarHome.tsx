"use client";

import React, { useState, useEffect } from 'react';
import { Search, Bell, Settings, User, LogOut } from 'lucide-react';
import Image from 'next/image';
import WalletConnectButton from '../walletButton';

interface UserData {
    name: string;
    clan: string;
    avatar: string;
    walletAddress: string;
}

const NavbarHome = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userData, setUserData] = useState<UserData | null>(null);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showCreateBattle, setShowCreateBattle] = useState(false);
    const [battleType, setBattleType] = useState<'pvp' | 'group' | null>(null);
    // Form states
    const [pvpForm, setPvpForm] = useState({ tokenA: '', duration: '', position: 'bullish', amount: '' });
    const [groupForm, setGroupForm] = useState({ duration: '', amount: '', maxPlayers: '', token: '', position: 'bullish' });

    // Mock function untuk cek status wallet connection
    useEffect(() => {
        // Simulasi pengecekan wallet connection
        const checkWalletConnection = () => {
            // Di implementasi nyata, ini akan mengecek status wallet dari context/provider
            const mockWalletConnected = false; // Ganti dengan logic wallet actual
            const mockUserData = {
                name: "John Doe",
                clan: "Dragon Clan",
                avatar: "/assets/avatar-placeholder.png",
                walletAddress: "0x1234...5678"
            };

            setIsLoggedIn(mockWalletConnected);
            if (mockWalletConnected) {
                setUserData(mockUserData);
            }
        };

        checkWalletConnection();
    }, []);

    const handleLogout = () => {
        setIsLoggedIn(false);
        setUserData(null);
        setShowUserMenu(false);
        // Di sini tambahkan logic untuk disconnect wallet
    };

    const formatWalletAddress = (address: string) => {
        return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
    };

    return (
        <header className="absolute top-0 right-0 left-20 h-20 flex items-center justify-between px-12 bg-transparent z-10">
            <div className="flex items-center gap-4">
                {/* Search bar bisa ditambahkan di sini */}
                <div className="hidden md:flex items-center bg-black/20 rounded-lg px-4 py-2 backdrop-blur-sm">
                    <Search size={16} className="text-gray-400 mr-2" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-transparent text-white placeholder-gray-400 outline-none text-sm w-64"
                    />
                </div>
                {/* Tombol Create Battle */}
                <button
                    className="ml-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-lg font-semibold shadow hover:from-blue-700 hover:to-purple-700 transition-colors"
                    onClick={() => { setShowCreateBattle(true); setBattleType(null); }}
                >
                    + Create Battle
                </button>
            </div>

            <div className="flex items-center gap-6">
                {/* Icon kanan selalu tampil */}
                <div className="flex items-center gap-4">
                    <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                        <Search size={20} />
                    </a>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                        <Bell size={20} />
                    </a>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                        <Settings size={20} />
                    </a>
                </div>

                {/* Login/Wallet/Avatar */}
                {isLoggedIn && userData ? (
                    <>
                        {/* Notification and Settings untuk user yang sudah login */}
                        <div className="flex items-center gap-4">
                            <button className="text-gray-300 hover:text-white transition-colors duration-200 relative">
                                <Bell size={20} />
                                <span className="absolute -top-1 -right-1 bg-red-500 rounded-full w-3 h-3 text-xs"></span>
                            </button>
                            <button className="text-gray-300 hover:text-white transition-colors duration-200">
                                <Settings size={20} />
                            </button>
                        </div>


                        {/* User Profile */}
                        <div className="relative">
                            <button
                                onClick={() => setShowUserMenu(!showUserMenu)}
                                className="flex items-center gap-3 bg-black/30 p-2 rounded-lg backdrop-blur-sm hover:bg-black/40 transition-colors duration-200"
                            >
                                <Image
                                    src={userData.avatar || "/assets/avatar-placeholder.png"}
                                    alt="User Avatar"
                                    className="rounded-full object-cover"
                                    width={40}
                                    height={40}
                                />
                                <div className="text-left">
                                    <p className="font-semibold text-white text-sm">{userData.name}</p>
                                    <p className="text-xs text-gray-400">{userData.clan}</p>
                                </div>
                            </button>

                            {/* User Dropdown Menu */}
                            {showUserMenu && (
                                <div className="absolute right-0 top-full mt-2 w-64 bg-black/90 backdrop-blur-lg rounded-lg border border-gray-700 shadow-xl z-20">
                                    <div className="p-4 border-b border-gray-700">
                                        <p className="text-white font-medium">{userData.name}</p>
                                        <p className="text-gray-400 text-sm">{userData.clan}</p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            {formatWalletAddress(userData.walletAddress)}
                                        </p>
                                    </div>
                                    <div className="p-2">
                                        <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors">
                                            <User size={16} />
                                            Profile
                                        </button>
                                        <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors">
                                            <Settings size={16} />
                                            Settings
                                        </button>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 px-3 py-2 text-red-400 hover:text-red-300 hover:bg-gray-800 rounded-md transition-colors"
                                        >
                                            <LogOut size={16} />
                                            Disconnect Wallet
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="flex items-center gap-4">
                        <WalletConnectButton />
                    </div>
                )}
            </div>

            {/* Overlay untuk menutup dropdown */}
            {showUserMenu && (
                <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowUserMenu(false)}
                />
            )}

            {showCreateBattle && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="bg-[#18181b] rounded-xl shadow-2xl w-full max-w-md p-8 relative animate-fadeIn">
                        <button
                            className="absolute top-3 right-3 text-gray-400 hover:text-white text-xl"
                            onClick={() => setShowCreateBattle(false)}
                            aria-label="Close"
                        >
                            ×
                        </button>
                        {!battleType && (
                            <>
                                <h2 className="text-2xl font-bold text-white mb-6 text-center">Create Battle Room</h2>
                                <div className="flex flex-col gap-4">
                                    <button
                                        className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg transition-colors"
                                        onClick={() => setBattleType('pvp')}
                                    >
                                        PvP Battle (1 vs 1)
                                    </button>
                                    <button
                                        className="w-full py-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold text-lg transition-colors"
                                        onClick={() => setBattleType('group')}
                                    >
                                        Group Battle (Multi-player)
                                    </button>
                                </div>
                            </>
                        )}
                        {battleType === 'pvp' && (
                            <form
                                className="flex flex-col gap-4 mt-2"
                                onSubmit={e => { e.preventDefault(); /* handle submit here */ }}
                            >
                                <h3 className="text-xl font-semibold text-white mb-2">PvP Battle</h3>
                                <input
                                    className="bg-zinc-800 text-white rounded px-3 py-2 outline-none"
                                    placeholder="Token A (e.g. BTC)"
                                    value={pvpForm.tokenA}
                                    onChange={e => setPvpForm(f => ({ ...f, tokenA: e.target.value }))}
                                    required
                                />
                                <input
                                    className="bg-zinc-800 text-white rounded px-3 py-2 outline-none"
                                    placeholder="Duration (seconds)"
                                    type="number"
                                    value={pvpForm.duration}
                                    onChange={e => setPvpForm(f => ({ ...f, duration: e.target.value }))}
                                    required
                                />

                            </form>
                        )}
                    </div>
                </div>
            )}
        </header>
        );
    }
export default NavbarHome;
