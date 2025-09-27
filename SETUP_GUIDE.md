# 🚀 0G Image Studio - Web3 Setup Guide

## ✅ **Contracts Deployed Successfully!**

Your contracts are deployed on Sepolia testnet:
- **MemeToken**: `0xE8Df6CD4609E6FFBe4c32C3Fd30D118D2d36E0e9`
- **ExperienceNFT**: `0xC1b7C84c3322A1b4AC10bb302adb35C6eEE2d024`

## 🔧 **Environment Setup**

1. **Create `.env.local` file** in your project root:
```env
# Contract Addresses
NEXT_PUBLIC_MEME_TOKEN_ADDRESS=0xE8Df6CD4609E6FFBe4c32C3Fd30D118D2d36E0e9
NEXT_PUBLIC_EXPERIENCE_NFT_ADDRESS=0xC1b7C84c3322A1b4AC10bb302adb35C6eEE2d024
NEXT_PUBLIC_UNISWAP_V3_LIQUIDITY_ADDRESS=

# Network Configuration (Sepolia Testnet)
NEXT_PUBLIC_CHAIN_ID=11155111
NEXT_PUBLIC_RPC_URL=https://sepolia.infura.io/v3/YOUR_PROJECT_ID

# Optional: XP Manager Address for ExperienceNFT
XP_MANAGER_ADDRESS=
```

2. **Get Sepolia ETH** from a faucet:
   - [Sepolia Faucet](https://sepoliafaucet.com/)
   - [Alchemy Faucet](https://sepoliafaucet.com/)

3. **Update RPC URL** with your Infura/Alchemy project ID

## 🎯 **Features Now Available**

### **1. Token Trading**
- ✅ Buy/sell tokens with bonding curve mechanics
- ✅ Real-time price quotes
- ✅ Balance tracking
- ✅ ETH ↔ Token conversions

### **2. Experience NFT System**
- ✅ Mint soulbound NFTs for users
- ✅ Earn experience points (XP)
- ✅ Track user progress through levels: Apprentice → Artisan → Maestro → Visionary
- ✅ NFT evolves based on experience level

### **3. Wallet Integration**
- ✅ MetaMask connection
- ✅ WalletConnect support
- ✅ Account balance display
- ✅ Transaction status tracking

### **4. Social Features**
- ✅ Post images with captions
- ✅ Link posts to token addresses
- ✅ Like and comment system
- ✅ Social feed display

## 🚀 **How to Test**

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Connect your wallet:**
   - Make sure you're on Sepolia testnet
   - Have some Sepolia ETH for gas

3. **Test token trading:**
   - Enter ETH amount to buy tokens
   - Enter token amount to sell
   - See real-time quotes
   - Execute buy/sell transactions

4. **Test social features:**
   - Upload and edit an image
   - Create a social post
   - Link to the token address
   - View the social feed

## 📋 **Next Steps**

### **Deploy Remaining Contracts:**
1. **ExperienceNFT** - For soulbound NFTs that evolve with XP
2. **UniswapV3Liquidity** - For liquidity management

### **Contract Deployment:**
Use the `contracts/DeploymentGuide.md` to deploy the remaining contracts with Remix IDE.

## 🔍 **Troubleshooting**

### **Common Issues:**
- **"Insufficient funds"**: Get Sepolia ETH from faucet
- **"Wrong network**: Switch to Sepolia testnet
- **"Contract not found"**: Check contract address in `.env.local`
- **"RPC error"**: Update RPC URL with valid project ID

### **Network Configuration:**
- **Chain ID**: 11155111 (Sepolia)
- **Currency**: SepoliaETH
- **RPC**: Your Infura/Alchemy endpoint

## 🎉 **You're Ready!**

Your 0G Image Studio now has full Web3 integration! Users can:
- Edit images with AI
- Trade meme tokens
- Earn experience points
- Post to social feed
- Connect wallets seamlessly

The bonding curve mechanics provide automatic price discovery, and the social features create a community around image creation and tokenization.
