// lib/wagmi.ts
import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { defineChain } from 'viem'

// Define Etherlink Testnet
export const etherlinkTestnet = defineChain({
  id: 128123, // Etherlink Testnet Chain ID
  name: 'Etherlink Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'XTZ',
    symbol: 'XTZ',
  },
  rpcUrls: {
    default: {
      http: ['https://node.ghostnet.etherlink.com'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Etherlink Explorer',
      url: 'https://testnet.explorer.etherlink.com',
    },
  },
  testnet: true,
})

export const config = getDefaultConfig({
  appName: 'Web3 Competition DApp',
  projectId: 'process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID', // Dapatkan dari walletconnect.com
  chains: [etherlinkTestnet],
  ssr: true, // Next.js SSR support
})
