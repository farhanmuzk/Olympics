"use client";

import React, { useState, useEffect } from 'react';
import { Search, Bell, Settings, User, LogOut, Sword } from 'lucide-react';
import Image from 'next/image';
import WalletConnectButton from '../walletButton';
import CreateBattleModal from '../CreateBattleModal';
import { useAccount } from 'wagmi';
import { Toaster } from 'react-hot-toast';

interface UserData {
    name: string;
    clan: string;
    avatar: string;
    walletAddress: string;
}

const NavbarHome = () => {
    const { isConnected, address } = useAccount();
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showCreateBattle, setShowCreateBattle] = useState(false);

    const formatAddress = (addr: string) => {
        return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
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
                    className="ml-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-lg font-semibold shadow hover:from-blue-700 hover:to-purple-700 transition-colors flex items-center gap-2"
                    onClick={() => setShowCreateBattle(true)}
                >
                    <Sword size={16} />
                    Create Battle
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
                {isConnected && address ? (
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
                                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                                    <span className="text-white text-sm font-bold">
                                        {address.slice(2, 4).toUpperCase()}
                                    </span>
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold text-white text-sm">{formatAddress(address)}</p>
                                    <p className="text-xs text-gray-400">Connected</p>
                                </div>
                            </button>

                            {/* User Dropdown Menu */}
                            {showUserMenu && (
                                <div className="absolute right-0 top-full mt-2 w-64 bg-black/90 backdrop-blur-lg rounded-lg border border-gray-700 shadow-xl z-20">
                                    <div className="p-4 border-b border-gray-700">
                                        <p className="text-white font-medium">{formatAddress(address)}</p>
                                        <p className="text-gray-400 text-sm">Wallet Connected</p>
                                        <p className="text-gray-500 text-xs mt-1 font-mono">
                                            {address}
                                        </p>
                                    </div>
                                    <div className="p-2">
                                        <button
                                            onClick={() => window.location.href = '/profile'}
                                            className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors"
                                        >
                                            <User size={16} />
                                            Profile
                                        </button>
                                        <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors">
                                            <Settings size={16} />
                                            Settings
                                        </button>
                                        <button
                                            onClick={() => setShowUserMenu(false)}
                                            className="w-full flex items-center gap-3 px-3 py-2 text-red-400 hover:text-red-300 hover:bg-gray-800 rounded-md transition-colors"
                                        >
                                            <LogOut size={16} />
                                            Close Menu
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

            {/* Create Battle Modal */}
            <CreateBattleModal
                isOpen={showCreateBattle}
                onClose={() => setShowCreateBattle(false)}
            />

            {/* Toast Notifications */}
            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 4000,
                    style: {
                        background: '#1F2937',
                        color: '#F9FAFB',
                        border: '1px solid #374151',
                    },
                }}
            />
        </header>
        );
    }
export default NavbarHome;
