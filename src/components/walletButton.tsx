import { ConnectButton } from '@rainbow-me/rainbowkit';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const WalletConnectButton: React.FC = () => {
    const router = useRouter();
    const pathname = usePathname();
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        if (isConnected && (pathname === '/' || pathname === '/login')) {
            router.push('/dashboard');
        }
    }, [isConnected, router, pathname]);

    return (
        <ConnectButton.Custom>
            {({
                account,
                chain,
                openAccountModal,
                openChainModal,
                openConnectModal,
                authenticationStatus,
                mounted,
            }) => {
                const ready = mounted && authenticationStatus !== 'loading';
                const connected =
                    ready &&
                    !!account &&
                    !!chain &&
                    (!authenticationStatus || authenticationStatus === 'authenticated');

                // Update connection state for useEffect
                if (connected !== isConnected) {
                    setIsConnected(connected);
                }

                if (!ready) {
                    return (
                        <div
                            aria-hidden="true"
                            style={{
                                opacity: 0,
                                pointerEvents: 'none',
                                userSelect: 'none',
                            }}
                        />
                    );
                }

                if (!connected) {
                    return (
                        <button
                            className="button background-transparent w-full sm:w-auto min-w-[140px] max-w-[200px] sm:max-w-none"
                            type="button"
                            onClick={openConnectModal}
                        >
                            <div className="border-line top-line" />
                            <div className="border-line bottom-line" />
                            <div className="border-line left-line" />
                            <div className="border-line right-line" />
                            <div className="inner1 text-sm sm:text-base px-2 sm:px-4">
                                <span className="hidden sm:inline">Play Game !</span>
                                <span className="sm:hidden">Play</span>
                                <div className="tl tri" />
                                <div className="tr tri" />
                                <div className="bl tri" />
                                <div className="br tri" />
                            </div>
                            <div className="dot dl" />
                            <div className="dot dr" />
                        </button>
                    );
                }

                if (chain && chain.unsupported) {
                    return (
                        <button
                            onClick={openChainModal}
                            type="button"
                            className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white font-medium px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm transition-colors duration-200 min-w-[120px]"
                        >
                            <span className="hidden sm:inline">Wrong Network</span>
                            <span className="sm:hidden">Wrong Net</span>
                        </button>
                    );
                }

                return (
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                        {/* Chain Button */}
                        <button
                            onClick={openChainModal}
                            type="button"
                            className="flex-1 sm:flex-none bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-3 py-2.5 rounded-lg transition-all duration-200 flex items-center justify-center sm:justify-start min-w-0"
                        >
                            {chain?.hasIcon && (
                                <div
                                    className="flex-shrink-0"
                                    style={{
                                        background: chain.iconBackground,
                                        width: 20,
                                        height: 20,
                                        borderRadius: 999,
                                        overflow: 'hidden',
                                        marginRight: 8,
                                    }}
                                >
                                    {chain.iconUrl && (
                                        <Image
                                            alt={chain.name ?? 'Chain icon'}
                                            src={chain.iconUrl}
                                            width={20}
                                            height={20}
                                            style={{ width: 20, height: 20 }}
                                        />
                                    )}
                                </div>
                            )}
                            <span className="text-xs sm:text-sm font-medium truncate">
                                {chain?.name}
                            </span>
                        </button>

                        {/* Account Button */}
                        <button
                            onClick={openAccountModal}
                            type="button"
                            className="flex-1 sm:flex-none bg-white hover:bg-gray-100 text-gray-900 font-medium px-3 sm:px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-all duration-200 shadow-lg hover:shadow-xl min-w-0 max-w-full"
                        >
                            <div className="truncate">
                                <span className="block sm:inline">
                                    {account?.displayName}
                                </span>
                                {account?.displayBalance && (
                                    <span className="block sm:inline text-xs sm:text-sm opacity-75 sm:opacity-100">
                                        <span className="hidden sm:inline"> (</span>
                                        {account.displayBalance}
                                        <span className="hidden sm:inline">)</span>
                                    </span>
                                )}
                            </div>
                        </button>
                    </div>
                );
            }}
        </ConnectButton.Custom>
    );
};

export default WalletConnectButton;
