"use client";

import React from 'react';
import Image from 'next/image';
import { CharacterCarousel } from './CharacterCarousel';

export const HeroSection = ({ videoSrc = "/assets/backgroundHeroSection.mp4" }) => {
    return (
        <div className="relative w-full min-h-screen h-screen bg-[#1A0B2E] overflow-hidden flex flex-col items-center text-white font-sans">
            <main className="w-full h-full">
                <div className="absolute inset-0 w-full h-full">
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                        style={{
                            width: '100vw',
                            height: '100vh',
                            transform: 'scale(1.05) sm:scale(1.1) lg:scale(1.2)',
                            pointerEvents: 'none',
                        }}
                    >
                        <source src={videoSrc} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>

                {/* Dark Overlay for Content Readability */}
                <div className="absolute inset-0 bg-black/40 sm:bg-black/50 z-10"></div>

                {/* Enhanced Background Effects */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#1A0B2E]/30 via-[#2D134A]/20 to-[#1A0B2E]/30 z-10"></div>

                {/* Animated Background Orbs */}
                <div className="absolute top-[-15%] sm:top-[-20%] left-[-15%] sm:left-[-10%] w-32 h-32 xs:w-40 xs:h-40 sm:w-48 sm:h-48 md:w-72 md:h-72 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] bg-purple-600/8 sm:bg-purple-600/10 rounded-full filter blur-2xl sm:blur-3xl opacity-40 sm:opacity-50 animate-pulse z-10"></div>
                <div className="absolute bottom-[-15%] sm:bottom-[-20%] right-[-15%] sm:right-[-10%] w-32 h-32 xs:w-40 xs:h-40 sm:w-48 sm:h-48 md:w-72 md:h-72 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] bg-fuchsia-500/8 sm:bg-fuchsia-500/10 rounded-full filter blur-2xl sm:blur-3xl opacity-40 sm:opacity-50 animate-pulse z-10"></div>

                {/* Main Content */}
                <div className="relative z-20 flex flex-col items-center justify-center min-h-screen text-center px-3 xs:px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
                    {/* JSAR Title */}
                    <div className="mb-4 sm:mb-6 md:mb-8 lg:mb-10 xl:mb-12">
                        <div className="relative w-full max-w-[280px] xs:max-w-[320px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[700px] 2xl:max-w-[800px] mx-auto">
                            <Image
                                src="/assets/headerHeroSection.png"
                                alt="JSAR Title"
                                width={800}
                                height={800}
                                className="w-full h-auto object-contain"
                                priority
                                sizes="(max-width: 475px) 280px, (max-width: 640px) 320px, (max-width: 768px) 400px, (max-width: 1024px) 500px, (max-width: 1280px) 600px, (max-width: 1536px) 700px"
                            />
                        <p className='text-sm sm:text-base md:text-sm lg:text-sm xl:text-lg text-white/70 w-2xl'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        </div>
                    </div>

                    {/* Character Carousel */}
                    <div className="w-full max-w-[300px] xs:max-w-[350px] sm:max-w-[450px] md:max-w-[550px] lg:max-w-[650px] xl:max-w-[750px] 2xl:max-w-[850px] mx-auto">
                        <CharacterCarousel />
                    </div>
                </div>
            </main>
        </div>
    );
};
