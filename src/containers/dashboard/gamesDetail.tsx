"use client";
import React from 'react';
import { ChevronLeftCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';



// --- KOMPONEN UTAMA ---
export default function GameDetail() {
  // Styles untuk cover section
  const pageStyles: React.CSSProperties = {
    display: 'flex',
    width: '100%',
    minHeight: '100vh',
    backgroundColor: '#1a1827',
    color: '#ffffff',
    fontFamily: '"Helvetica Neue", Arial, sans-serif',
    overflow: 'hidden',
    position: 'relative',
  };
  const contentSectionStyles: React.CSSProperties = {
    flex: '0 0 45%',
    padding: '4rem 5rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  };
  const imageSectionStyles: React.CSSProperties = {
    flex: '1',
    backgroundImage: "url('/assets/backgroundHome.jpg')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundColor: '#222', // fallback jika gambar gagal
    height: '100%',
  };
  const mainTitleStyles: React.CSSProperties = {
    fontFamily: '"Impact", "Arial Black", sans-serif',
    fontSize: 'clamp(3rem, 10vw, 7rem)',
    fontWeight: 900,
    margin: '0',
    lineHeight: '1.1',
    textTransform: 'uppercase',
  };
  const quoteStyles: React.CSSProperties = {
    fontSize: '1.25rem',
    fontWeight: 600,
    margin: '2rem 0',
    color: '#e0e0e0',
  };
  const descriptionStyles: React.CSSProperties = {
    fontSize: '1rem',
    color: '#b0b0b0',
    lineHeight: '1.6',
    maxWidth: '500px',
  };

  // --- DATA UNTUK KARAKTER ---
  const characterData = [
    { image: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png?20210521171500', title: 'Character Concept A' },
    { image: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png?20210521171500', title: 'Character Concept B' },
    { image: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png?20210521171500', title: 'Character Concept C' },
    { image: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png?20210521171500', title: 'Character Concept D' },
    { image: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png?20210521171500title', title: 'MQ Pet' },
    { image: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png?20210521171500', title: 'Item & Props' },
  ];

  // --- KOMPONEN KARTU KARAKTER ---
  type CharacterCardProps = {
    image: string;
    title: string;
  };
  function CharacterCard({ image, title }: CharacterCardProps) {
    const cardVariants = {
      hidden: { opacity: 0, scale: 0.95 },
      visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" as any } },
    };
    return (
      <motion.div
        className="flex justify-center items-center"
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Image
          src={image}
          alt={title}
          width={500}
          height={500}
          className="w-full h-auto object-contain max-w-md"
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/assets/backgroundHome.jpg'; }}
        />
      </motion.div>
    );
  }

  // --- KOMPONEN BAGIAN GRID DESAIN KARAKTER ---
  function CharacterDesignSection() {
    return (
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <header className="mb-12 md:mb-16">
            <h1 className="font-heading text-4xl md:text-5xl text-gray-800">MQ FAMILY A版</h1>
            <p className="text-base text-gray-500 mt-2 tracking-widest uppercase">Character Design</p>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-y-16">
            {characterData.map((char) => (
              <CharacterCard key={char.title} image={char.image} title={char.title} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      {/* COVER SECTION */}
      <div style={pageStyles}>
        <div style={{position: 'absolute', top: '2rem', left: '4.5rem', zIndex: 10}}>
          <a href="/dashboard"><ChevronLeftCircle width={40} height={40}/></a>
        </div>
        {/* Left Column: Text Content */}
        <div style={contentSectionStyles} className="mt-4">
          <h1 style={mainTitleStyles}>Arm Wrestling Clash</h1>
          <p style={quoteStyles}>
            Ready to bet on strength? This is the ultimate PvP showdown where coins meet muscle. Join the arena and put your bets where your power is.
          </p>
          <p style={descriptionStyles}>
            Arm Wrestling Clash brings you into a high-stakes world where every match is a test of reflex, timing, and strategy. Challenge real players in intense PvP battles, place your bets, and prove your dominance at the table.
          </p>
        </div>
        {/* Right Column: Image */}
        <div style={imageSectionStyles} />
      </div>
      {/* CHARACTER DESIGN SECTION */}
      <CharacterDesignSection />
    </div>
  );
}
