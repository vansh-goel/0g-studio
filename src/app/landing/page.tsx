"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { useRouter } from "next/navigation";
import { WalletConnect } from "@/components/WalletConnect";
import dynamic from "next/dynamic";
import { useEffect } from "react";

const ThemeToggle = dynamic(
    () => import("@/components/theme-toggle").then((mod) => ({ default: mod.ThemeToggle })),
    {
        ssr: false,
        loading: () => (
            <div className="h-9 w-20 rounded-full border border-[var(--border)] bg-[var(--card)] opacity-80" aria-hidden />
        ),
    }
);

export default function LandingPage() {
    const { isConnected } = useAccount();
    const router = useRouter();
    const [isTransitioning, setIsTransitioning] = useState(false);

    // Check if user is already connected and redirect to studio immediately
    useEffect(() => {
        if (isConnected && !isTransitioning) {
            setIsTransitioning(true);
            // Use replace instead of push for instantaneous navigation without history
            router.replace("/studio");
        }
    }, [isConnected, router, isTransitioning]);

    const handleWalletConnect = () => {
        if (isConnected) {
            setIsTransitioning(true);
            router.replace("/studio");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[var(--background)] via-[var(--muted)] to-[var(--background)] flex flex-col">
            {/* Header */}
            <header className="flex justify-between items-center p-6">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[var(--foreground)] flex items-center justify-center">
                        <span className="text-[var(--background)] font-bold text-sm">0G</span>
                    </div>
                    <h1 className="text-xl font-semibold">0G Image Studio</h1>
                </div>
                <ThemeToggle />
            </header>

            {/* Main Content */}
            <main className="flex-1 flex items-center justify-center px-6">
                <div className="max-w-2xl w-full text-center space-y-8">
                    {/* Hero Section */}
                    <div className="space-y-6">
                        <div className="space-y-4">
                            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
                                Create, Edit &{" "}
                                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                    Tokenize
                                </span>
                            </h2>
                            <p className="text-xl text-[var(--muted-foreground)] max-w-lg mx-auto">
                                Transform your images into AI-enhanced masterpieces and launch them as meme tokens on the blockchain.
                            </p>
                        </div>
                        
                        {/* Connect Wallet Button */}
                        <div className="py-8">
                            <div className="flex justify-center">
                                <div className="transform hover:scale-105 transition-transform duration-300" onClick={handleWalletConnect}>
                                    <WalletConnect onConnect={handleWalletConnect} />
                                </div>
                            </div>
                            <p className="mt-4 text-sm text-muted-foreground">
                                Connect your wallet to start creating and trading tokens
                            </p>
                        </div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)]">
                                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mb-4 mx-auto">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h3 className="font-semibold mb-2">AI-Powered Editing</h3>
                                <p className="text-sm text-[var(--muted-foreground)]">
                                    Enhance RAW and JPEG images with advanced AI processing
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)]">
                                <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center mb-4 mx-auto">
                                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                                    </svg>
                                </div>
                                <h3 className="font-semibold mb-2">Meme Token Launch</h3>
                                <p className="text-sm text-[var(--muted-foreground)]">
                                    Generate and deploy meme tokens with AI-generated metadata
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)]">
                                <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/20 flex items-center justify-center mb-4 mx-auto">
                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                    </svg>
                                </div>
                                <h3 className="font-semibold mb-2">DeFi Integration</h3>
                                <p className="text-sm text-[var(--muted-foreground)]">
                                    Trade tokens with Uniswap V3 liquidity pools
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Wallet Connect Section */}
                    <div className="space-y-6">
                        <div className="p-8 rounded-3xl border border-[var(--border)] bg-[var(--card)]">
                            <div className="space-y-4">
                                <h3 className="text-2xl font-semibold">Ready to Start Creating?</h3>
                                <p className="text-[var(--muted-foreground)]">
                                    Connect your wallet to access the full studio experience
                                </p>

                                <div className="pt-4">
                                    <WalletConnect onConnect={handleWalletConnect} />
                                </div>

                                {isConnected && (
                                    <div className={`transition-all duration-500 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                                        <div className="flex items-center justify-center gap-2 text-green-600">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className="font-medium">Wallet Connected! Redirecting to studio...</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Additional Info */}
                        <div className="text-sm text-[var(--muted-foreground)] space-y-2">
                            <p>✨ Powered by 0G Compute & Storage</p>
                            <p>🔗 Built on Ethereum Sepolia Testnet</p>
                            <p>🎨 Experience-based NFT evolution system</p>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="p-6 text-center text-sm text-[var(--muted-foreground)]">
                <p>0G Image Studio - Decentralized Creative Platform</p>
            </footer>
        </div>
    );
}
