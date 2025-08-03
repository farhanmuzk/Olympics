"use client";
import type { FC, ReactNode } from 'react';
import {
    ChevronDown,
    ChevronRight,
    Plus,
    Search,
    Box,
    Lightbulb,
    Camera,
    Move,
    Layers,
    Pencil,
    Type,
    Settings,
    Share2,
    Maximize,
    Sun,
    Sparkles,
    Wind,
    Eye,
    Copy,
    Trash2,
    MoreHorizontal
} from 'lucide-react';
import Image from 'next/image';

// Helper component for panel sections
const PanelSection: FC<{ title: string; children: ReactNode; defaultOpen?: boolean }> = ({ title, children, defaultOpen = true }) => (
    <details open={defaultOpen} className="w-full">
        <summary className="flex items-center justify-between p-2 cursor-pointer hover:bg-zinc-700 rounded-md">
            <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">{title}</span>
            <ChevronDown className="w-4 h-4 text-zinc-400 transition-transform duration-200 open:rotate-180" />
        </summary>
        <div className="p-2 space-y-2">
            {children}
        </div>
    </details>
);

// Helper component for interactive list items
const ListItem: FC<{ icon?: ReactNode; label: string; actions?: ReactNode }> = ({ icon, label, actions }) => (
    <div className="flex items-center justify-between p-2 rounded-md hover:bg-zinc-600/50 group">
        <div className="flex items-center gap-2">
            {icon}
            <span className="text-sm text-zinc-200">{label}</span>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            {actions}
        </div>
    </div>
);

// Left Sidebar Components
const PagePanel = () => (
    <div className="bg-zinc-800 rounded-lg p-2 space-y-2">
        <h3 className="text-sm font-bold text-zinc-100 px-2">Page</h3>
        <ListItem label="Layout" actions={<Plus className="w-4 h-4 text-zinc-400" />} />
        <ListItem label="Modeling" actions={<Plus className="w-4 h-4 text-zinc-400" />} />
        <ListItem label="UV Editing" actions={<Plus className="w-4 h-4 text-zinc-400" />} />
        <ListItem label="Textures" actions={<Plus className="w-4 h-4 text-zinc-400" />} />
        <button className="w-full mt-2 text-sm bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors">
            Add New Page
        </button>
    </div>
);

const LayersPanel = () => (
    <div className="bg-zinc-800 rounded-lg p-2 space-y-2 flex-grow flex flex-col">
        <h3 className="text-sm font-bold text-zinc-100 px-2">Layers</h3>
        <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
                type="text"
                placeholder="Search"
                className="w-full bg-zinc-700/50 border border-zinc-600 rounded-md pl-8 pr-2 py-1.5 text-sm text-zinc-200 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
        </div>
        <div className="flex-grow space-y-1 overflow-y-auto">
            <details open>
                <summary className="flex items-center gap-2 p-2 cursor-pointer rounded-md hover:bg-zinc-700/50">
                    <ChevronDown className="w-4 h-4 text-zinc-400" />
                    <span className="text-sm font-semibold text-zinc-200">Scene</span>
                </summary>
                <div className="pl-4 border-l border-zinc-700 ml-4">
                    <ListItem icon={<Sun className="w-4 h-4 text-zinc-400" />} label="Directional Light" />
                    <details open className="pl-2">
                        <summary className="flex items-center gap-2 p-2 cursor-pointer rounded-md hover:bg-zinc-700/50">
                            <ChevronDown className="w-4 h-4 text-zinc-400" />
                            <span className="text-sm font-semibold text-zinc-200">Objects</span>
                        </summary>
                         <div className="pl-4 border-l border-zinc-700 ml-4">
                            <ListItem icon={<Box className="w-4 h-4 text-blue-500" />} label="Model" />
                            <ListItem icon={<Layers className="w-4 h-4 text-zinc-400" />} label="UV Editing" />
                            <ListItem icon={<Pencil className="w-4 h-4 text-zinc-400" />} label="Modeling" />
                         </div>
                    </details>
                    <ListItem icon={<Maximize className="w-4 h-4 text-zinc-400" />} label="Floor" />
                </div>
            </details>
        </div>
    </div>
);

// Right Sidebar Components
const RightSidebar = () => (
    <div className="w-64 bg-zinc-800 rounded-lg p-2 space-y-2 flex flex-col overflow-y-auto">
        <PanelSection title="Frame">
            <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                    <label className="text-zinc-300">Size</label>
                    <div className="flex gap-1">
                        <input type="text" defaultValue="1920" className="w-14 bg-zinc-700 text-zinc-200 rounded p-1 text-center text-xs" />
                        <span className="text-zinc-500">x</span>
                        <input type="text" defaultValue="1080" className="w-14 bg-zinc-700 text-zinc-200 rounded p-1 text-center text-xs" />
                    </div>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <label className="text-zinc-300">Auto Zoom</label>
                    <button className="text-zinc-200 bg-zinc-700 px-3 py-1 rounded-md text-xs">None</button>
                </div>
                 <div className="flex justify-between items-center text-sm">
                    <label className="text-zinc-300">Screen UI</label>
                    <button className="text-zinc-200 bg-zinc-700 px-3 py-1 rounded-md text-xs">None</button>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <label className="text-zinc-300">Color</label>
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-black border-2 border-zinc-600"></div>
                        <span className="text-zinc-200">100%</span>
                    </div>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <label className="text-zinc-300">Specular</label>
                    <button className="text-zinc-200 bg-zinc-700 px-3 py-1 rounded-md text-xs">None</button>
                </div>
            </div>
        </PanelSection>

        <PanelSection title="Camera">
             <div className="bg-zinc-700/50 aspect-video rounded-md flex items-center justify-center">
                <Camera className="w-12 h-12 text-zinc-500" />
            </div>
            <div className="flex justify-between items-center text-sm mt-2">
                <label className="text-zinc-300">View</label>
                <select className="bg-zinc-700 text-zinc-200 rounded p-1 text-xs border border-zinc-600 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>Orthographic</option>
                    <option>Perspective</option>
                </select>
            </div>
        </PanelSection>

        <PanelSection title="Light" defaultOpen={false}><p className="text-xs text-zinc-400 text-center">Light settings...</p></PanelSection>
        <PanelSection title="Simulation" defaultOpen={false}><p className="text-xs text-zinc-400 text-center">Simulation settings...</p></PanelSection>
        <PanelSection title="Effects" defaultOpen={false}><p className="text-xs text-zinc-400 text-center">Effects settings...</p></PanelSection>
    </div>
);


const MainViewport = () => (
    <div className="flex-grow bg-zinc-900/50 border-x-2 border-zinc-800 flex items-center justify-center relative">
      <Image src={'/assets/backgroundHome.jpg'} width={1920} height={1080} alt="Background" className="absolute inset-0 object-cover w-full h-full" />
    </div>
);

// Main Component
const GameDetail = () => {
    return (
        <div className="bg-zinc-900 text-white w-full h-screen flex flex-col font-sans overflow-hidden">
            {/* Main Content Area */}
            <main className="flex flex-grow overflow-hidden">
                {/* Left Sidebar */}
                <aside className="w-64 bg-zinc-800/50 p-2 flex flex-col gap-2">
                    <PagePanel />
                    <LayersPanel />
                </aside>

                {/* Center Viewport */}
                <MainViewport />

                {/* Right Sidebar */}
                <aside className="w-72 bg-zinc-800/50 p-2">
                    <RightSidebar />
                </aside>
            </main>
        </div>
    );
};

export default GameDetail;
