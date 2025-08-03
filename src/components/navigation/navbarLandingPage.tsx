"use client";

import React from 'react';
import WalletConnectButton from '../walletButton';
import Image from 'next/image';

// Navbar Component
const Navbar: React.FC = () => {
    const navItems = ['Specs', 'Products', 'Temple', 'Roadmap', 'FAQs'];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 bg-[#cd7ffa] rounded-lg opacity-70 w-fit">
                        <Image src="/assets/logoOlympics.png" alt="Logo" width={40} height={40} />
                    </div>

                    {/* Navigation Items */}


                    {/* Connect Button */}
                    <div className="flex items-center">
                        <div className="hidden md:block mr-8">
                            <div className="ml-10 flex items-baseline space-x-4">
                                {navItems.map((item) => (
                                    <a
                                        key={item}
                                        href="#"
                                        className="text-white hover:text-gray-300 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                    >
                                        {item}
                                    </a>
                                ))}
                            </div>
                        </div>
                        <WalletConnectButton />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
