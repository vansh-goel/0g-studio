"use client";

import { useEffect, useState } from "react";
import { useAccount, useReadContract } from "wagmi";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { WalletConnect } from "@/components/WalletConnect";
import { contractAddresses } from "@/lib/wagmi";
import { MEME_TOKEN_FACTORY_ABI, EXPERIENCE_NFT_ABI } from "@/lib/contracts";
import { ExperienceNFT } from "@/components/ExperienceNFT";
import { fetchUserTokens, fetchUserNFTs, type TokenInfo, type NFTInfo } from "@/lib/tokenFetcher";

const ThemeToggle = dynamic(
  () => import("@/components/theme-toggle").then((mod) => ({ default: mod.ThemeToggle })),
  {
    ssr: false,
    loading: () => (
      <div className="h-9 w-20 rounded-full border border-[var(--border)] bg-[var(--card)] opacity-80" aria-hidden />
    ),
  }
);

// Types are now imported from tokenFetcher

export default function ProfilePage() {
  const { isConnected, address } = useAccount();
  const router = useRouter();
  const [userTokens, setUserTokens] = useState<TokenInfo[]>([]);
  const [userNFTs, setUserNFTs] = useState<NFTInfo[]>([]);
  const [activeTab, setActiveTab] = useState<'tokens' | 'nfts' | 'mint'>('tokens');

  // Redirect to landing page if not connected
  useEffect(() => {
    if (!isConnected) {
      router.push("/landing");
    }
  }, [isConnected, router]);

  // Read deployed tokens from factory
  const { data: deployedTokens } = useReadContract({
    address: contractAddresses.memeTokenFactory as `0x${string}`,
    abi: MEME_TOKEN_FACTORY_ABI,
    functionName: "getDeployedTokens",
  });

  // Read NFT balance
  const { data: nftBalance } = useReadContract({
    address: contractAddresses.experienceNFT as `0x${string}`,
    abi: EXPERIENCE_NFT_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
  });

  // Fetch real token details from contracts
  useEffect(() => {
    const fetchTokenDetails = async () => {
      if (!address) return;

      try {
        const tokens = await fetchUserTokens(address);
        setUserTokens(tokens);
      } catch (error) {
        console.error('Error fetching user tokens:', error);
      }
    };

    fetchTokenDetails();
  }, [address]);

  // Fetch real NFT details from contracts and Lighthouse
  useEffect(() => {
    const fetchNFTDetails = async () => {
      if (!nftBalance || nftBalance === 0n || !address) return;

      try {
        const nftCount = Number(nftBalance);
        const nfts = await fetchUserNFTs(address, nftCount);
        setUserNFTs(nfts);
      } catch (error) {
        console.error('Error fetching user NFTs:', error);
      }
    };

    fetchNFTDetails();
  }, [nftBalance, address]);

  const getLevel = (xp: number) => {
    if (xp < 100) return "Apprentice";
    if (xp < 300) return "Artisan";
    if (xp < 600) return "Maestro";
    return "Visionary";
  };

  if (!isConnected) {
    return null; // Will redirect, no need to render anything
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-[var(--border)] bg-[var(--background)]">
        <div className="container mx-auto flex justify-between items-center py-3 px-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--foreground)] flex items-center justify-center">
              <span className="text-[var(--background)] font-bold text-sm">0G</span>
            </div>
            <h1 className="text-xl font-semibold">0G Image Studio</h1>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-6">
              <a href="/studio" className="text-sm font-medium hover:text-primary">Studio</a>
              <a href="/trade" className="text-sm font-medium hover:text-primary">Trade</a>
              <a href="/profile" className="text-sm font-medium text-primary">Profile</a>
            </nav>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <WalletConnect />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto py-8 px-4">
        {/* Profile Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">{address?.slice(2, 4)}</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold">My Profile</h2>
              <p className="text-muted-foreground">{address?.slice(0, 6)}...{address?.slice(-4)}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-[var(--border)] mb-6">
          <div className="flex space-x-8">
            <button
              className={`pb-2 font-medium ${activeTab === 'tokens' ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`}
              onClick={() => setActiveTab('tokens')}
            >
              My Tokens
            </button>
            <button
              className={`pb-2 font-medium ${activeTab === 'nfts' ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`}
              onClick={() => setActiveTab('nfts')}
            >
              Experience NFTs
            </button>
            <button
              className={`pb-2 font-medium ${activeTab === 'mint' ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`}
              onClick={() => setActiveTab('mint')}
            >
              Mint NFT
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'tokens' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userTokens.length > 0 ? (
                userTokens.map((token) => (
                  <div key={token.address} className="border rounded-lg overflow-hidden">
                    <div className="h-40 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-[var(--background)] flex items-center justify-center">
                        <span className="text-3xl font-bold">{token.symbol.slice(0, 2)}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold">{token.name}</h3>
                          <p className="text-sm text-muted-foreground">{token.symbol}</p>
                        </div>
                        {token.isCreator && (
                          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 rounded-full">
                            Creator
                          </span>
                        )}
                      </div>
                      <p className="text-sm mb-4">{token.description}</p>
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm text-muted-foreground">Balance</p>
                          <p className="font-medium">{token.balance} {token.symbol}</p>
                        </div>
                        <Button size="sm" variant="outline" onClick={() => router.push(`/trade?token=${token.address}`)}>Trade</Button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full p-8 text-center border rounded-lg">
                  <p className="text-muted-foreground">You don't have any tokens yet</p>
                  <div className="mt-4">
                    <Button onClick={() => router.push('/studio')}>Create a Token</Button>
                    <Button variant="outline" className="ml-2" onClick={() => router.push('/trade')}>Buy Tokens</Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : activeTab === 'nfts' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userNFTs.length > 0 ? (
                userNFTs.map((nft) => (
                  <div key={nft.tokenId} className="border rounded-lg overflow-hidden">
                    <div className="h-40 bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-[var(--background)] flex items-center justify-center">
                        <span className="text-2xl font-bold">{nft.level.slice(0, 1)}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold">Experience NFT #{nft.tokenId}</h3>
                          <p className="text-sm text-muted-foreground">Level: {nft.level}</p>
                        </div>
                      </div>
                      <div className="mt-4">
                        <p className="text-sm text-muted-foreground mb-1">Experience</p>
                        <div className="w-full bg-muted rounded-full h-2.5">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full"
                            style={{ width: `${Math.min(nft.experience / 10, 100)}%` }}
                          ></div>
                        </div>
                        <p className="text-sm mt-1">{nft.experience} XP</p>
                      </div>
                      <div className="mt-4">
                        <Button size="sm" variant="outline" className="w-full">View Details</Button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full p-8 text-center border rounded-lg">
                  <p className="text-muted-foreground">You don't have any Experience NFTs yet</p>
                  <div className="mt-4">
                    <Button onClick={() => setActiveTab('mint')}>Mint Your First NFT</Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
              <h2 className="text-xl font-semibold mb-4">Mint Experience NFT</h2>
              <p className="text-muted-foreground mb-6">Mint an Experience NFT to track your creative journey</p>
              <ExperienceNFT />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}