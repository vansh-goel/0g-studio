import { createConfig, http } from 'wagmi';
import { hardhat, sepolia } from 'wagmi/chains';
import { injected, metaMask } from 'wagmi/connectors';
import { getContractAddresses, getNetworkConfig } from './contracts';

const { chainId, rpcUrl } = getNetworkConfig();

// Define the chain based on environment
const chain = chainId === 31337 ? hardhat : sepolia;

export const config = createConfig({
    chains: [chain],
    connectors: [
        injected(),
        metaMask(),
        // WalletConnect removed - add back when you have a project ID
        // walletConnect({
        //   projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID || '',
        // }),
    ],
    transports: {
        [chain.id]: http(rpcUrl),
    },
} as any);

export const contractAddresses = getContractAddresses();
