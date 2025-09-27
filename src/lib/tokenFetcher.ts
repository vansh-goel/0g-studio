import { readContract } from '@wagmi/core';
import { contractAddresses, config } from './wagmi';
import { MEME_TOKEN_FACTORY_ABI, EXPERIENCE_NFT_ABI } from './contracts';
import { INDIVIDUAL_TOKEN_ABI } from './individualTokenABI';

export interface TokenInfo {
    address: string;
    name: string;
    symbol: string;
    description: string;
    image: string;
    twitter: string;
    telegram: string;
    website: string;
    developer: string;
    totalSupply?: string;
    balance: string;
    isCreator: boolean;
}

export interface NFTInfo {
    tokenId: number;
    level: string;
    experience: number;
    image: string;
    metadata?: any;
}

/**
 * Fetch metadata for a single token contract
 */
export async function fetchTokenMetadata(tokenAddress: string): Promise<TokenInfo | null> {
    try {
        const [name, symbol, description, image, twitter, telegram, website, developer, totalSupply] = await Promise.all([
            readContract(config, {
                address: tokenAddress as `0x${string}`,
                abi: INDIVIDUAL_TOKEN_ABI,
                functionName: "name",
            }),
            readContract(config, {
                address: tokenAddress as `0x${string}`,
                abi: INDIVIDUAL_TOKEN_ABI,
                functionName: "symbol",
            }),
            readContract(config, {
                address: tokenAddress as `0x${string}`,
                abi: INDIVIDUAL_TOKEN_ABI,
                functionName: "description",
            }),
            readContract(config, {
                address: tokenAddress as `0x${string}`,
                abi: INDIVIDUAL_TOKEN_ABI,
                functionName: "image",
            }),
            readContract(config, {
                address: tokenAddress as `0x${string}`,
                abi: INDIVIDUAL_TOKEN_ABI,
                functionName: "twitter",
            }),
            readContract(config, {
                address: tokenAddress as `0x${string}`,
                abi: INDIVIDUAL_TOKEN_ABI,
                functionName: "telegram",
            }),
            readContract(config, {
                address: tokenAddress as `0x${string}`,
                abi: INDIVIDUAL_TOKEN_ABI,
                functionName: "website",
            }),
            readContract(config, {
                address: tokenAddress as `0x${string}`,
                abi: INDIVIDUAL_TOKEN_ABI,
                functionName: "developer",
            }),
            readContract(config, {
                address: tokenAddress as `0x${string}`,
                abi: INDIVIDUAL_TOKEN_ABI,
                functionName: "totalSupply",
            }),
        ]);

        return {
            address: tokenAddress,
            name: name as string,
            symbol: symbol as string,
            description: description as string,
            image: image as string,
            twitter: twitter as string,
            telegram: telegram as string,
            website: website as string,
            developer: developer as string,
            totalSupply: totalSupply ? totalSupply.toString() : undefined,
            balance: '0', // Will be set when fetching user tokens
            isCreator: false, // Will be set when fetching user tokens
        };
    } catch (error) {
        console.error(`Error fetching token metadata for ${tokenAddress}:`, error);
        return null;
    }
}

/**
 * Fetch user's balance for a specific token
 */
export async function fetchUserTokenBalance(tokenAddress: string, userAddress: string): Promise<string> {
    try {
        const balance = await readContract(config, {
            address: tokenAddress as `0x${string}`,
            abi: INDIVIDUAL_TOKEN_ABI,
            functionName: "balanceOf",
            args: [userAddress as `0x${string}`],
        });
        return balance ? balance.toString() : '0';
    } catch (error) {
        console.error(`Error fetching balance for token ${tokenAddress}:`, error);
        return '0';
    }
}

/**
 * Fetch all deployed tokens with their real metadata
 */
export async function fetchAllTokens(): Promise<TokenInfo[]> {
    try {
        console.log('🔍 Fetching all tokens...');
        console.log('Factory address:', contractAddresses.memeTokenFactory);

        // Check if factory address is set
        if (!contractAddresses.memeTokenFactory) {
            console.log('❌ Factory contract address not set. Please set NEXT_PUBLIC_MEME_TOKEN_FACTORY_ADDRESS');
            return [];
        }

        console.log('📡 Calling getDeployedTokens on factory...');
        // Get deployed token addresses from factory
        const deployedTokens = await readContract(config, {
            address: contractAddresses.memeTokenFactory as `0x${string}`,
            abi: MEME_TOKEN_FACTORY_ABI,
            functionName: "getDeployedTokens",
        });

        console.log('📋 Deployed tokens result:', deployedTokens);

        if (!Array.isArray(deployedTokens) || deployedTokens.length === 0) {
            console.log('❌ No deployed tokens found or contract not accessible');
            return [];
        }

        console.log(`✅ Found ${deployedTokens.length} deployed tokens`);

        // Fetch metadata for each token
        const tokenPromises = deployedTokens.map((tokenAddress: string) =>
            fetchTokenMetadata(tokenAddress)
        );

        const tokens = await Promise.all(tokenPromises);
        return tokens.filter((token): token is TokenInfo => token !== null);
    } catch (error) {
        console.error('Error fetching all tokens:', error);
        console.log('This might be because the factory contract is not deployed or accessible');
        return [];
    }
}

/**
 * Fetch user's tokens with real balances and creator status
 */
export async function fetchUserTokens(userAddress: string): Promise<TokenInfo[]> {
    try {
        const allTokens = await fetchAllTokens();

        // Fetch user balances and determine creator status for each token
        const userTokens = await Promise.all(
            allTokens.map(async (token) => {
                const balance = await fetchUserTokenBalance(token.address, userAddress);
                const isCreator = token.developer.toLowerCase() === userAddress.toLowerCase();
                const hasBalance = Number(balance) > 0;

                return {
                    ...token,
                    balance: balance || '0',
                    isCreator,
                    // Only include tokens the user created or has a balance of
                    shouldInclude: isCreator || hasBalance,
                };
            })
        );

        return userTokens
            .filter((token): token is TokenInfo & { shouldInclude: boolean } => token !== null)
            .filter(token => token.shouldInclude)
            .map(({ shouldInclude, ...token }) => token as TokenInfo);
    } catch (error) {
        console.error('Error fetching user tokens:', error);
        return [];
    }
}

/**
 * Fetch NFT metadata from Lighthouse IPFS
 */
export async function fetchNFTMetadata(metadataUrl: string): Promise<any> {
    try {
        const response = await fetch(metadataUrl);
        if (!response.ok) {
            throw new Error(`Failed to fetch metadata: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching NFT metadata:', error);
        return null;
    }
}

/**
 * Fetch user's NFTs with their real metadata from Lighthouse
 */
export async function fetchUserNFTs(userAddress: string, nftBalance: number): Promise<NFTInfo[]> {
    try {
        const nfts: NFTInfo[] = [];

        for (let i = 0; i < nftBalance; i++) {
            try {
                // Get token URI from NFT contract
                const tokenURI = await readContract(config, {
                    address: contractAddresses.experienceNFT as `0x${string}`,
                    abi: EXPERIENCE_NFT_ABI,
                    functionName: "tokenURI",
                    args: [BigInt(i + 1)],
                });

                // Fetch metadata from Lighthouse
                const metadata = await fetchNFTMetadata(tokenURI as string);

                if (metadata) {
                    nfts.push({
                        tokenId: i + 1,
                        level: metadata.attributes?.find((attr: any) => attr.trait_type === "Level")?.value || "Unknown",
                        experience: metadata.attributes?.find((attr: any) => attr.trait_type === "Experience")?.value || 0,
                        image: metadata.image || `/nft-${(i + 1) % 4 + 1}.svg`,
                        metadata,
                    });
                } else {
                    // Fallback to placeholder if metadata fetch fails
                    nfts.push({
                        tokenId: i + 1,
                        level: "Unknown",
                        experience: 0,
                        image: `/nft-${(i + 1) % 4 + 1}.svg`,
                    });
                }
            } catch (error) {
                console.error(`Error fetching NFT ${i + 1}:`, error);
                // Add placeholder NFT if metadata fetch fails
                nfts.push({
                    tokenId: i + 1,
                    level: "Unknown",
                    experience: 0,
                    image: `/nft-${(i + 1) % 4 + 1}.svg`,
                });
            }
        }

        return nfts;
    } catch (error) {
        console.error('Error fetching user NFTs:', error);
        return [];
    }
}
