"use client";
import React from 'react';
import { Home, Gamepad2, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Sidebar = () => {
    const pathname = usePathname();

    return (
        <div className="absolute top-10 left-10 w-20 bg-black/30 backdrop-blur-sm flex flex-col items-center py-4 space-y-6 rounded-2xl">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <Image src="/assets/logoOlympics.png" alt="Logo" width={60} height={60} />
            </div>
            <nav className="flex flex-col items-center space-y-8 mt-8">
                <Link
                    href="/dashboard"
                    className={`p-2 rounded-lg ${pathname === '/dashboard' ? 'bg-[#cd78ff] text-white' : 'text-white hover:text-white'}`}
                >
                    <Home size={24} />
                </Link>
                <Link
                    href="/games"
                    className={`p-2 rounded-lg ${pathname === '/games' ? 'bg-[#cd78ff] text-white' : 'text-white hover:text-white'}`}
                >
                    <Gamepad2 size={24} />
                </Link>
                <Link
                    href="/profile"
                    className={`p-2 rounded-lg ${pathname === '/profile' ? 'bg-[#cd78ff] text-white' : 'text-gray-400 hover:text-white'}`}
                >
                    <User size={24} />
                </Link>
            </nav>
        </div>
    );
};

export default Sidebar;
