// components/CharacterCarousel.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CharacterCard } from './CharacterCard';
import { characters } from './dataSection';

export const CharacterCarousel = () => {
    const activeIndex = Math.floor(characters.length / 2);

    // Tambahkan state untuk windowWidth
    const [windowWidth, setWindowWidth] = useState<number>(0);

    useEffect(() => {
        // Set windowWidth saat komponen mount
        const handleResize = () => setWindowWidth(window.innerWidth);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="w-full h-48 xs:h-56 sm:h-64 md:h-72 lg:h-80 xl:h-70 2xl:h-96 flex items-center justify-center z-20 px-2 xs:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 mt-4">
            <div className="relative flex items-center justify-center w-full max-w-full xs:max-w-[320px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[500px] xl:max-w-[500px] 2xl:max-w-[1200px]">
                {characters.map((char, index) => {
                    const isActive = index === activeIndex;
                    const offset = index - activeIndex;

                    // Responsive spacing based on windowWidth
                    const getSpacing = () => {
                        if (windowWidth < 475) return offset * 35;
                        if (windowWidth < 640) return offset * 42;
                        if (windowWidth < 768) return offset * 50;
                        if (windowWidth < 1024) return offset * 60;
                        if (windowWidth < 1280) return offset * 70;
                        return offset * 80;
                    };

                    const getScale = () => {
                        if (isActive) {
                            if (windowWidth < 475) return 0.7;
                            if (windowWidth < 640) return 0.8;
                            if (windowWidth < 768) return 0.9;
                            if (windowWidth < 1024) return 1.0;
                            if (windowWidth < 1280) return 1.1;
                            return 1.2;
                        } else {
                            if (windowWidth < 475) return 0.4;
                            if (windowWidth < 640) return 0.5;
                            if (windowWidth < 768) return 0.6;
                            if (windowWidth < 1024) return 0.65;
                            if (windowWidth < 1280) return 0.7;
                            return 0.75;
                        }
                    };

                    const getHoverScale = () => {
                        if (isActive) {
                            if (windowWidth < 475) return 0.75;
                            if (windowWidth < 640) return 0.85;
                            if (windowWidth < 768) return 0.95;
                            if (windowWidth < 1024) return 1.05;
                            if (windowWidth < 1280) return 1.15;
                            return 1.25;
                        } else {
                            if (windowWidth < 475) return 0.45;
                            if (windowWidth < 640) return 0.55;
                            if (windowWidth < 768) return 0.65;
                            if (windowWidth < 1024) return 0.7;
                            if (windowWidth < 1280) return 0.75;
                            return 0.8;
                        }
                    };

                    const getYOffset = () => {
                        if (isActive) return 0;
                        if (windowWidth < 640) return 8;
                        if (windowWidth < 1024) return 12;
                        return 16;
                    };

                    const getRotation = () => {
                        if (windowWidth < 640) return offset * 3;
                        if (windowWidth < 1024) return offset * 4;
                        return offset * 5;
                    };

                    const getVisibilityThreshold = () => {
                        if (windowWidth < 640) return 1;
                        if (windowWidth < 1024) return 1.5;
                        return 2;
                    };

                    return (
                        <motion.div
                            key={char.id}
                            className="absolute"
                            initial={false}
                            animate={{
                                x: getSpacing(),
                                scale: getScale(),
                                y: getYOffset(),
                                rotateZ: getRotation(),
                                zIndex: characters.length - Math.abs(offset),
                                opacity: Math.abs(offset) > getVisibilityThreshold() ? 0 : 1,
                            }}
                            transition={{
                                type: 'spring',
                                stiffness: 300,
                                damping: 25,
                                opacity: { duration: 0.3 }
                            }}
                            whileHover={{
                                scale: getHoverScale(),
                                y: isActive ? -4 : getYOffset() - 4,
                                transition: {
                                    duration: 0.2,
                                    type: 'spring',
                                    stiffness: 400,
                                    damping: 25
                                }
                            }}
                            style={{
                                filter: isActive ? 'brightness(1)' : 'brightness(0.7)',
                            }}
                        >
                            <CharacterCard character={char} isActive={isActive} />
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};
