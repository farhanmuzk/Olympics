// components/CharacterCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export const CharacterCard = ({ character, isActive }) => (
    <div className={`relative flex-shrink-0 w-48 h-60 sm:w-56 sm:h-72 md:w-64 md:h-80 rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-500 ${isActive ? 'shadow-2xl' : 'shadow-lg'}`}>
        {/* Background Image */}
        <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500"
            style={{
                backgroundImage: `url(${character.imageUrl})`,
                transform: isActive ? 'scale(1.05)' : 'scale(1)',
            }}
        />

        {/* Gradient Overlay */}
        <div
            className="absolute inset-0 opacity-80"
            style={{
                background: `linear-gradient(135deg, ${character.gradientFrom}40 0%, ${character.gradientTo}80 100%)`,
            }}
        />

        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Glowing Border Effect */}
        <div
            className={`absolute inset-0 rounded-2xl sm:rounded-3xl border-2 transition-all duration-500 ${isActive ? 'border-white/50' : 'border-white/20'
                }`}
            style={{
                boxShadow: isActive ? `inset 0 0 40px ${character.gradientFrom}50, 0 0 30px ${character.gradientFrom}30` : 'none',
            }}
        />

        {/* Content Overlay */}
        <div className="relative z-10 flex flex-col justify-between h-full p-4 sm:p-6 text-white">
            {/* Top Section - Rating */}
            <div className="flex justify-end">
                <motion.div
                    className="flex items-center gap-1 sm:gap-2 bg-black/40 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-1.5 border border-white/20"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: isActive ? 1 : 0.7, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <Star size={12} className="sm:w-3.5 sm:h-3.5 text-yellow-400" fill="currentColor" />
                    <span className="font-bold text-xs sm:text-sm">{character.rating}</span>
                </motion.div>
            </div>

            {/* Bottom Section - Character Info */}
            <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <div className="mb-2 sm:mb-3">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-black tracking-wide drop-shadow-lg mb-1">
                        {character.name}
                    </h3>
                    <p className="text-white/80 text-xs sm:text-sm font-medium bg-white/10 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 inline-block border border-white/20">
                        {character.game}
                    </p>
                </div>

                {/* Decorative Element */}
                <motion.div
                    className="w-8 sm:w-12 h-0.5 sm:h-1 bg-gradient-to-r from-transparent via-white to-transparent mx-auto rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isActive ? 1 : 0 }}
                    transition={{ delay: 0.3, duration: 0.3 }}
                />
            </motion.div>
        </div>

        {/* Shine Effect */}
        <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent rounded-2xl sm:rounded-3xl opacity-0"
            animate={{
                opacity: isActive ? [0, 0.3, 0] : 0,
                x: isActive ? [-100, 100] : 0
            }}
            transition={{
                duration: 2,
                repeat: isActive ? Infinity : 0,
                repeatDelay: 3
            }}
        />
    </div>
);
