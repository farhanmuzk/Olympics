import NavbarHome from '@/components/navigation/navbarHome';
import Sidebar from '@/containers/dashboard/sidebarList';
import HeaderGames from '@/containers/games/headerGames';
import { Search, Gamepad2, Users, Users2, Globe, Home, Sun } from 'lucide-react';
import Image from 'next/image';

// Anda dapat menyalin kode ini ke dalam file .tsx, misalnya `app/dashboard/page.tsx`.
// Pastikan Anda telah menginstal lucide-react.

// --- DATA STATIS (MOCK DATA) ---
// Ganti ini dengan data dari API Anda
const contentData = [
  {
    id: 1,
    thumbnailUrl: '/assets/backgroundHome.jpg',
    avatarUrl: '/assets/logoOlympics.png',
    title: 'Arm Wrestling Clash',
    channelName: 'Most Played',
    ongoing: true,
    time: '20.09.2025 19:00',
    tooltip: 'Arm Wreslting Kompetisi',
  },
  {
    id: 2,
    thumbnailUrl: 'https://i.pinimg.com/1200x/db/9e/8d/db9e8dde16c4c305067c04d9c264052e.jpg',
    avatarUrl: '/assets/logoOlympics.png',
    title: 'Marathon MasterBet',
    channelName: 'Most Recent',
    ongoing: true,
    time: '20.09.2025 20:00',
    tooltip: 'Endurance Marathon Ongoing',
  },
  {
    id: 3,
    thumbnailUrl: 'https://i.pinimg.com/736x/54/0f/9c/540f9c86e29181ba465d3f67f8c5b6e8.jpg',
    avatarUrl: '/assets/logoOlympics.png',
    title: 'Boxing Duel Royale',
    channelName: 'Promoted',
    ongoing: true,
    time: '20.09.2025 21:00',
    tooltip: 'Boxing Royale Tournament',
  },
  {
    id: 4,
    thumbnailUrl: 'https://i.pinimg.com/736x/60/4d/b6/604db60f244927d673121311620dcc89.jpg',
    avatarUrl: '/assets/logoOlympics.png',
    title: 'Basket Battle',
    channelName: 'Promoted',
    ongoing: true,
    time: '20.09.2025 22:00',
    tooltip: 'Basketball PvP Clash',
  },
  {
    id: 5,
    thumbnailUrl: 'https://i.pinimg.com/1200x/60/89/6b/60896b11be6b8da38aff2f9e3b5f4b67.jpg',
    avatarUrl: '/assets/logoOlympics.png',
    title: 'Ping Pong Clash',
    channelName: 'Trending',
    ongoing: true,
    time: '20.09.2025 23:00',
    tooltip: 'Ping Pong Fast Bet',
  },
  {
    id: 6,
    thumbnailUrl: 'https://i.pinimg.com/1200x/5f/b9/5a/5fb95addc099b2c57e313713a404c449.jpg',
    avatarUrl: '/assets/logoOlympics.png',
    title: 'Sprint Showdown',
    channelName: 'Trending',
    ongoing: true,
    time: '21.09.2025 00:00',
    tooltip: 'Sprint Race Ongoing',
  },
  {
    id: 7,
    thumbnailUrl: 'https://i.pinimg.com/1200x/3d/94/73/3d9473b792fe7e2d75ea6f390523a55d.jpg',
    avatarUrl: '/assets/logoOlympics.png',
    title: 'Volley Showdown',
    channelName: 'Most Played',
    ongoing: true,
    time: '20.09.2025 19:00',
    tooltip: 'Live PvP Volleyball Bet',
  },
];

const categories = [
  { label: 'All', icon: <Home size={22} /> },
  { label: 'Gaming', icon: <Gamepad2 size={22} /> },
  { label: 'PvP', icon: <Users size={22} /> },
  { label: 'Group', icon: <Users2 size={22} /> },
  { label: 'Outdoor', icon: <Globe size={22} /> },
  { label: 'Indoor', icon: <Sun size={22} /> },
];

// --- KOMPONEN-KOMPONEN UI ---


const CategoryFilters = () => (
  <div className="py-3 border-y border-zinc-800">
    <div className="flex items-center gap-3 overflow-x-auto pb-2">
      {categories.map((cat, index) => (
        <button
          key={index}
          className={`flex flex-col items-center justify-center px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors min-w-[70px] ${index === 0
            ? 'bg-[#cd78ff] text-white'
            : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'}
          `}
        >
          <span className="mb-1">{cat.icon}</span>
          <span>{cat.label}</span>
        </button>
      ))}
    </div>
  </div>
);

const ContentCard = ({ data }: { data: typeof contentData[0] }) => {
  // Untuk Arm Wrestling Clash (id:1), tampilkan tanpa blur, label, waktu, tooltip
  if (data.id === 1) {
    return (
      <div>
        <div className="w-full aspect-video rounded-lg overflow-hidden mb-3">
          <Image src={data.thumbnailUrl} alt={data.title} width={500} height={300} className="w-full h-full object-cover" />
        </div>
        <div className="flex items-start gap-3">
          <Image src={data.avatarUrl} alt={data.channelName} width={40} height={40} className="w-9 h-9 rounded-full mt-0.5 bg-amber-50" />
          <div>
            <h3 className="font-semibold text-zinc-100 leading-snug">{data.title}</h3>
            <p className="text-sm text-zinc-400">{data.channelName}</p>
          </div>
        </div>
      </div>
    );
  }
  // Untuk game lain, tetap ada blur, label, waktu, tooltip
  return (
    <div className="relative group">
      <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-3">
        <Image src={data.thumbnailUrl} alt={data.title} width={500} height={300} className="w-full h-full object-cover scale-105 transition-transform duration-300 group-hover:scale-110" />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col justify-between">
          {data.ongoing && (
            <span className="absolute top-3 left-3 bg-[#cd78ff] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10">ONGOING</span>
          )}
          <span className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded-md">
            {data.time}
          </span>
          <span className="absolute top-3 right-3 bg-white/80 text-xs text-zinc-800 px-2 py-1 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {data.tooltip}
          </span>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <Image src={data.avatarUrl} alt={data.channelName} width={40} height={40} className="w-9 h-9 rounded-full mt-0.5 bg-amber-50" />
        <div>
          <h3 className="font-semibold text-zinc-100 leading-snug">{data.title}</h3>
          <p className="text-sm text-zinc-400">{data.channelName}</p>
        </div>
      </div>
    </div>
  );
};

// --- KOMPONEN UTAMA HALAMAN ---

export default function MinimalistContentPlatformPage() {
    return (
        <div className="bg-zinc-900 min-h-screen font-sans">
            <NavbarHome />
            <Sidebar />
            <main className="p-4 sm:p-6 mx-30" style={{ paddingTop: '80px' }}>
                <HeaderGames />
                <CategoryFilters />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-8">
                    {contentData.map((item) => (
                        <ContentCard key={item.id} data={item} />
                    ))}
                </div>
            </main>
        </div>
    );
}
