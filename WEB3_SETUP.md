# Web3 Integration Setup

This document explains how to set up the Web3 integration for the 0G Image Studio.

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Contract Addresses (deploy from Remix and update these)
NEXT_PUBLIC_MEME_TOKEN_FACTORY_ADDRESS=0x...
NEXT_PUBLIC_EXPERIENCE_NFT_ADDRESS=0x...
NEXT_PUBLIC_UNISWAP_V3_LIQUIDITY_ADDRESS=0x...

# Network Configuration
NEXT_PUBLIC_CHAIN_ID=31337
NEXT_PUBLIC_RPC_URL=http://localhost:8545

# Optional: XP Manager Address for ExperienceNFT
XP_MANAGER_ADDRESS=0x...

# Optional: WalletConnect Project ID
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_project_id
```

## Contract Deployment

1. Deploy the contracts using Remix IDE:
   - `MemeTokenFactory.sol`
   - `ExperienceNFT.sol`
   - `UniswapV3Liquidity.sol`

2. Copy the deployed contract addresses to your `.env.local` file

## Features Implemented

### 1. Wallet Connection
- Connect with MetaMask, WalletConnect, or injected wallets
- Display connected wallet address
- Disconnect functionality

### 2. Experience NFT
- Mint soulbound NFT for users
- Earn experience points (XP)
- Track user progress through levels: Apprentice → Artisan → Maestro → Visionary
- NFT evolves based on experience level

### 3. Token Minting
- Create ERC20 tokens from edited images
- Set token metadata (name, symbol, description, social links)
- Bonding curve mechanics for buying/selling tokens

### 4. Social Feed
- Post images with captions
- Link posts to token addresses
- Like and comment functionality
- View other users' posts

## API Endpoints

- `GET /api/tokens` - Fetch all tokens and posts
- `POST /api/tokens` - Create new tokens or posts

## Components

- `Web3Provider` - Wagmi provider wrapper
- `WalletConnect` - Wallet connection component
- `TokenMinting` - Token creation form
- `ExperienceNFT` - NFT management component
- `SocialFeed` - Social media feed

## Usage

1. Set up environment variables
2. Deploy contracts to your preferred network
3. Update contract addresses in `.env.local`
4. Start the development server: `npm run dev`
5. Connect your wallet and start using the Web3 features!

## Network Support

Currently configured for:
- Hardhat local network (chainId: 31337)
- Sepolia testnet (chainId: 11155111)

To add more networks, update the `wagmi.ts` configuration file.
