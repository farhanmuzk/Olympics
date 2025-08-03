import React from 'react';
import Image from 'next/image';

// Interface untuk data teman
interface Friend {
    id: number;
    name: string;
    avatar: string;
    isOnline?: boolean;
}

// Props untuk komponen FriendsList
interface FriendsListProps {
    friends?: Friend[];
    maxDisplay?: number;
}

// Data default teman jika tidak ada props yang diberikan
const defaultFriends: Friend[] = [
    {
        id: 1,
        name: "Friend 1",
        avatar: "https://i.pinimg.com/1200x/3d/94/73/3d9473b792fe7e2d75ea6f390523a55d.jpg",
        isOnline: true
    },
    {
        id: 2,
        name: "Friend 2",
        avatar: "https://i.pinimg.com/1200x/3d/94/73/3d9473b792fe7e2d75ea6f390523a55d.jpg",
        isOnline: true
    },
    {
        id: 3,
        name: "Friend 3",
        avatar: "https://i.pinimg.com/1200x/3d/94/73/3d9473b792fe7e2d75ea6f390523a55d.jpg",
        isOnline: false
    },
    {
        id: 4,
        name: "Friend 4",
        avatar: "https://i.pinimg.com/1200x/3d/94/73/3d9473b792fe7e2d75ea6f390523a55d.jpg",
        isOnline: true
    },
    {
        id: 5,
        name: "Friend 5",
        avatar: "https://i.pinimg.com/1200x/3d/94/73/3d9473b792fe7e2d75ea6f390523a55d.jpg",
        isOnline: false
    },
    {
        id: 6,
        name: "Friend 6",
        avatar: "https://i.pinimg.com/1200x/3d/94/73/3d9473b792fe7e2d75ea6f390523a55d.jpg",
        isOnline: true
    }
];

const FriendsList: React.FC<FriendsListProps> = ({
    friends = defaultFriends,
    maxDisplay = 6
}) => {
    const displayFriends = friends.slice(0, maxDisplay);

    return (
        <div className="absolute top-20 right-8 w-20 bg-black/30 backdrop-blur-sm flex flex-col items-center py-4 space-y-4 rounded-2xl">
            {displayFriends.map((friend) => (
                <div
                    key={friend.id}
                    className="relative group"
                    title={friend.name}
                >
                    <Image
                        src={friend.avatar}
                        alt={friend.name}
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-full border-2 border-transparent hover:border-purple-500 cursor-pointer transition-all duration-200 hover:scale-105"
                    />

                    {/* Status online indicator */}
                    {friend.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-black rounded-full"></div>
                    )}

                    {/* Tooltip */}
                    <div className="absolute right-full mr-2 top-1/2 transform -translate-y-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-20">
                        {friend.name}
                        {friend.isOnline && <span className="text-green-400 ml-1">• Online</span>}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FriendsList;
