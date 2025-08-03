import { Share, User, Mail, Move3d, Lightbulb, Video, X, Layers, ArrowRight, Camera, Swords, Star, Check, ArrowUp, ArrowDown } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

// Basic component for each card in the grid
const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <div className={`bg-[#1C1C1E]/80 backdrop-blur-sm border border-zinc-700/30 rounded-xl p-4 flex flex-col gap-4 transition-all duration-300 hover:bg-[#1C1C1E]/90 hover:border-zinc-600/40 ${className}`}>
        {children}
    </div>
);

// Card #1: Show Your Skills
const RealityKitCard = () => (
    <Card className="lg:col-span-2 bg-transparent">
        {/* Visual Element */}
        <div className="">
            <div className="relative w-full h-full min-h-[140px]">
                <Image
                    src="https://i.pinimg.com/originals/68/05/d5/6805d53268d5c223827f96dd667357f4.gif"
                    alt="RealityKit"
                    fill
                    className="object-cover"
                />
            </div>
        </div>
        {/* Text Content */}
        <div>
            <h2 className="text-base font-semibold text-zinc-50 mb-1 realistic-marker-highlight"><span className='realistic-marker-highlight m-0'>Time to Flex Your Skills</span></h2>

            <svg xmlns="//www.w3.org/2000/svg" version="1.1" className="svg-filters" style={{ display: 'none' }}>
                <defs>
                    <filter id="marker-shape">
                        <feTurbulence type="fractalNoise" baseFrequency="0 0.05" numOctaves="1" result="warp" />
                        <feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="30" in="SourceGraphic" in2="warp" />
                    </filter>
                </defs>
            </svg>
            <p className="text-zinc-400 text-sm leading-relaxed">
                Challenge your buddies to epic PvP battles and crush them in front of everyone. Time to show who's the real dev boss!
            </p>
        </div>
    </Card>
);

// Card #2: Watch Live Battles
const CollaborationCard = () => (
    <Card className="lg:col-span-3 bg-tra">
        {/* Visual Element */}
        <div className="bg-gradient-to-br from-black/60 to-zinc-900/60 border border-zinc-700/40 rounded-lg relative overflow-hidden min-h-[140px]">
            <Image src="https://i.pinimg.com/originals/2c/74/27/2c74272d68ad55dc8610308494c98eea.gif" alt="Collaboration" fill className="object-cover" />
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Image src="https://i.pinimg.com/736x/82/e2/e0/82e2e022bb8b8f985207d5a921c6e617.jpg" width={24} height={24} alt="Collaboration" className="w-6 h-6 rounded-full bg-zinc-600"></Image>
                        <Image src="https://i.pinimg.com/1200x/ad/44/ef/ad44efff26f604077495754d6331bb5e.jpg" width={24} height={24} alt="Collaboration" className="w-6 h-6 rounded-full bg-zinc-600"></Image>
                        <p className="text-xs text-zinc-100 ml-1">Matt & Tom Battle</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <button className="bg-green-500 text-black text-xs font-semibold px-3 py-1 rounded-md">Join Battle</button>
                        <button className="bg-zinc-700 text-white text-xs font-semibold px-3 py-1 rounded-md">Battle Details</button>
                    </div>
                </div>
            </div>
        </div>
        {/* Text Content */}
        <div>
            <h2 className="text-base font-semibold text-zinc-50 mb-1">Watch Epic Showdowns</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
                Grab some popcorn and watch intense battles unfold! See what's at stake - Bitcoin? ETH? The suspense is real, so jump in and join the action!
            </p>
        </div>
    </Card>
);

// Card #3: Team Projects
const UserListItem = ({ name, role, isYou }: { name: string; role: string; isYou: boolean }) => (
    <div className="flex items-center justify-between text-xs bg-transparent">
        <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-zinc-600/60 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-zinc-400" />
            </div>
            <p className="font-medium text-zinc-100 text-sm">
                {name} {isYou && <span className="text-zinc-400 font-normal">(you)</span>}
            </p>
        </div>
        <p className="text-zinc-400">{role}</p>
    </div>
);

const TeamProjectsCard = () => {
    const users = [
        { name: 'Tom', role: 'Feeling confident, Tom?', isYou: true },
        { name: 'John', role: 'LOL so brave!!!', isYou: false },
        { name: 'Lenon', role: 'Viking spirit!!', isYou: false },
    ];
    return (
        <Card className="lg:col-span-2 bg-transparent">
            <div className="bg-transparent border border-zinc-700/40 rounded-lg p-3 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                    <div className="bg-transparent p-1.5 rounded-lg">
                        <Swords />
                    </div>
                    <div>
                        <p className="text-xs font-semibold uppercase text-zinc-400">Status : Battle</p>
                        <h3 className="font-semibold text-zinc-50 text-sm">Bitcoin (Mike) vs Ethereum (Tom)</h3>
                    </div>
                </div>
                <div className="flex flex-col gap-2.5">
                    {users.map((user) => <UserListItem key={user.name} {...user} />)}
                </div>
                <div className="relative">
                    <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-400" />
                    <input
                        type="email"
                        placeholder="Add your message..."
                        className="w-full bg-[#1C1C1E]/80 border border-zinc-600/50 rounded-md pl-8 pr-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
                    />
                </div>
            </div>
            <div>
                <h2 className="text-base font-semibold text-zinc-50 mb-1">Connect with Anyone</h2>
                <p className="text-zinc-400 text-sm leading-relaxed">
                    Use the chat feature to spice up battles or throw some friendly shade at your opponents. Keep it fun!
                </p>
            </div>
        </Card>
    );
};

// Card #4: Battle Rooms
const VantagePointsCard = () => (
    <Card className="lg:col-span-2 bg-transparent">
        <div className=" border border-zinc-700/40 rounded-lg p-3 flex-grow flex flex-col justify-between min-h-[140px] min-w-[300px]">
            <div>
                <p className="text-xs font-semibold uppercase text-zinc-400 mb-3">Battle Room</p>
                <div className="space-y-1.5">
                    <button className="w-full text-left flex justify-between items-center bg-zinc-700/40 p-2 rounded-md text-sm transition-colors hover:bg-zinc-700/60">
                        Tom Mike <Star className="w-3 h-3" />
                    </button>
                    <button className="w-full text-left flex justify-between items-center hover:bg-zinc-700/40 p-2 rounded-md text-sm transition-colors">
                        Driver John <User className="w-3 h-3" />
                    </button>
                    <button className="w-full text-left flex justify-between items-center hover:bg-zinc-700/40 p-2 rounded-md text-sm transition-colors">
                        Side Nice <User className="w-3 h-3" />
                    </button>
                    <button className="w-full text-left flex justify-between items-center hover:bg-zinc-700/40 p-2 rounded-md text-sm transition-colors">
                        John Packer <User className="w-3 h-3" />
                    </button>
                </div>
            </div>
            <div className="flex items-center justify-between mt-3 bg-zinc-900/60 p-2.5 rounded-lg">
                <div className="text-sm">
                    <p className="font-bold">You</p>
                </div>
                <button className="bg-green-600/80 hover:bg-green-600 p-1.5 rounded-full transition-colors">
                    <Check className="w-4 h-4" />
                </button>
            </div>
        </div>
        <div>
            <h2 className="text-base font-semibold text-zinc-50 mb-1">Group Battle Royale</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
                <span className='circle-sketch-highlight'>PvP too easy?</span> Try group battles and see who's the last dev standing. May the best coder win!
            </p>
        </div>
    </Card>
);

// Card #5: Leaderboard
const AssetVariantsCard = () => (
    <Card className="lg:col-span-1 bg-transparent">
        <div className="bg-transparent border border-zinc-700/40 rounded-lg p-3 flex-grow min-h-[140px]">
            <div className="space-y-2">
                <button className="w-full text-left flex items-center gap-2 bg-zinc-700/40 p-2 rounded-md transition-colors hover:bg-zinc-700/60">
                    <ArrowUp className="w-3 h-3 text-green-400" />
                    <div>
                        <p className="text-xs font-semibold">You</p>
                        <p className="text-xs text-zinc-400">Win Rate : 80%</p>
                    </div>
                </button>
                <button className="w-full text-left flex items-center gap-2 hover:bg-zinc-700/40 p-2 rounded-md transition-colors">
                    <ArrowDown className="w-3 h-3 text-red-500" />
                    <div>
                        <p className="text-xs font-semibold">John Packer</p>
                        <p className="text-xs text-zinc-400">Win Rate : 78%</p>
                    </div>
                </button>
                <button className="w-full text-left flex items-center gap-2 hover:bg-zinc-700/40 p-2 rounded-md transition-colors">
                    <ArrowUp className="w-3 h-3 text-green-400" />
                    <div>
                        <p className="text-xs font-semibold">Side Nice</p>
                        <p className="text-xs text-zinc-400">Win Rate : 72%</p>
                    </div>
                </button>
                <button className="w-full text-left flex items-center gap-2 hover:bg-zinc-700/40 p-2 rounded-md transition-colors">
                    <ArrowUp className="w-3 h-3 text-green-400" />
                    <div>
                        <p className="text-xs font-semibold">Driver John</p>
                        <p className="text-xs text-zinc-400">Win Rate : 54%</p>
                    </div>
                </button>
            </div>
        </div>
        <div>
            <h2 className="text-base font-semibold text-zinc-50 mb-1">Track the Leaderboard</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
                Show everyone you're at the top because of skill, not luck. Own that #1 spot!
            </p>
        </div>
    </Card>
);

// Main component that handles the Bento Grid layout
const BentoGridPage = () => {
    return (
        <section className="relative bg-gradient-to-b from-[#0D0D0D] via-[#111111] to-[#0A0A0A] text-zinc-50 py-16 px-4 sm:px-6 lg:px-8">
            {/* Background overlay for smooth transitions */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-zinc-950/20 to-transparent pointer-events-none"></div>

            <div className="relative max-w-5xl mx-auto">

                {/* Bento Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-6">
                    <RealityKitCard />
                    <CollaborationCard />
                    <TeamProjectsCard />
                    <VantagePointsCard />
                    <AssetVariantsCard />
                </div>
            </div>
        </section>
    );
};

export default BentoGridPage;
