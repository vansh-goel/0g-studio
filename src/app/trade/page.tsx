"use client";

import { useEffect, useState } from "react";
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { WalletConnect } from "@/components/WalletConnect";
import { contractAddresses } from "@/lib/wagmi";
import { MEME_TOKEN_FACTORY_ABI } from "@/lib/contracts";
import { fetchAllTokens, type TokenInfo } from "@/lib/tokenFetcher";
import { INDIVIDUAL_TOKEN_ABI } from "@/lib/individualTokenABI";
import { UniswapLiquidityManager } from "@/components/UniswapLiquidityManager";
import { parseEther } from "viem";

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

export default function TradePage() {
  const { isConnected } = useAccount();
  const router = useRouter();
  const [tokens, setTokens] = useState<TokenInfo[]>([]);
  const [selectedToken, setSelectedToken] = useState<TokenInfo | null>(null);
  const [buyAmount, setBuyAmount] = useState("0.01");
  const [sellAmount, setSellAmount] = useState("100");

  // Write contract hooks for buy/sell
  const { writeContract: writeBuy, data: buyHash, isPending: isBuyPending } = useWriteContract();
  const { writeContract: writeSell, data: sellHash, isPending: isSellPending } = useWriteContract();

  const { isLoading: isBuyConfirming, isSuccess: isBuySuccess } = useWaitForTransactionReceipt({
    hash: buyHash,
  });

  const { isLoading: isSellConfirming, isSuccess: isSellSuccess } = useWaitForTransactionReceipt({
    hash: sellHash,
  });

  // Fetch real token data when a token is selected
  const { data: currentPrice } = useReadContract({
    address: selectedToken?.address as `0x${string}`,
    abi: INDIVIDUAL_TOKEN_ABI,
    functionName: "getCurrentPrice",
    query: { enabled: !!selectedToken }
  });

  const { data: contractBalance } = useReadContract({
    address: selectedToken?.address as `0x${string}`,
    abi: INDIVIDUAL_TOKEN_ABI,
    functionName: "balanceOf",
    args: selectedToken?.address ? [selectedToken.address] : undefined,
    query: { enabled: !!selectedToken }
  });

  const { data: totalSupply } = useReadContract({
    address: selectedToken?.address as `0x${string}`,
    abi: INDIVIDUAL_TOKEN_ABI,
    functionName: "totalSupply",
    query: { enabled: !!selectedToken }
  });

  // Buy tokens function
  const handleBuyTokens = async () => {
    if (!selectedToken || !buyAmount) return;

    try {
      await writeBuy({
        address: selectedToken.address as `0x${string}`,
        abi: INDIVIDUAL_TOKEN_ABI,
        functionName: 'buyTokens',
        value: parseEther(buyAmount),
      });
    } catch (error) {
      console.error('Error buying tokens:', error);
    }
  };

  // Sell tokens function
  const handleSellTokens = async () => {
    if (!selectedToken || !sellAmount) return;

    try {
      await writeSell({
        address: selectedToken.address as `0x${string}`,
        abi: INDIVIDUAL_TOKEN_ABI,
        functionName: 'sellTokens',
        args: [parseEther(sellAmount)],
      });
    } catch (error) {
      console.error('Error selling tokens:', error);
    }
  };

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

  // Fetch real token details from contracts
  useEffect(() => {
    const fetchTokenDetails = async () => {
      try {
        const tokenDetails = await fetchAllTokens();
        setTokens(tokenDetails);
      } catch (error) {
        console.error('Error fetching tokens:', error);
      }
    };

    fetchTokenDetails();
  }, []);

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
              <a href="/trade" className="text-sm font-medium text-primary">Trade</a>
              <a href="/profile" className="text-sm font-medium hover:text-primary">Profile</a>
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Token List */}
          <div className="md:col-span-1 space-y-4">
            <h2 className="text-2xl font-bold">Available Tokens</h2>
            <div className="space-y-2">
              {tokens.length > 0 ? (
                tokens.map((token) => (
                  <div
                    key={token.address}
                    className={`p-4 rounded-lg border cursor-pointer transition-colors ${selectedToken?.address === token.address ? 'border-primary bg-primary/5' : 'border-[var(--border)] hover:bg-accent'}`}
                    onClick={() => setSelectedToken(token)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                        <span className="font-semibold">{token.symbol.slice(0, 2)}</span>
                      </div>
                      <div>
                        <h3 className="font-medium">{token.name}</h3>
                        <p className="text-sm text-muted-foreground">{token.symbol}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center border rounded-lg">
                  <p className="text-muted-foreground">No tokens available yet</p>
                  <p className="text-sm mt-2">Create your first token in the Studio!</p>
                </div>
              )}
            </div>
          </div>

          {/* Trading Interface */}
          <div className="md:col-span-2">
            {selectedToken ? (
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-2xl font-bold">{selectedToken.symbol.slice(0, 2)}</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{selectedToken.name}</h2>
                    <p className="text-muted-foreground">{selectedToken.symbol}</p>
                  </div>
                </div>

                <div className="p-4 rounded-lg border border-[var(--border)]">
                  <p className="text-sm text-muted-foreground mb-4">{selectedToken.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Buy Section */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Buy Tokens</h3>
                      <div className="space-y-2">
                        <label className="text-sm">ETH Amount</label>
                        <div className="flex">
                          <input
                            type="number"
                            value={buyAmount}
                            onChange={(e) => setBuyAmount(e.target.value)}
                            className="flex-1 px-3 py-2 border rounded-l-md bg-background"
                            min="0.001"
                            step="0.001"
                          />
                          <div className="px-3 py-2 border border-l-0 rounded-r-md bg-muted">
                            ETH
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Estimated tokens: ~{currentPrice ? (Number(buyAmount) * Number(currentPrice) / 1e18).toFixed(2) : 'Calculating...'} {selectedToken.symbol}
                        </p>
                      </div>
                      <Button
                        className="w-full"
                        onClick={handleBuyTokens}
                        disabled={isBuyPending || isBuyConfirming || !selectedToken}
                      >
                        {isBuyPending || isBuyConfirming ? 'Buying...' : 'Buy Tokens'}
                      </Button>
                    </div>

                    {/* Sell Section */}
                    <div className="space-y-4">
                      <h3 className="font-semibold">Sell Tokens</h3>
                      <div className="space-y-2">
                        <label className="text-sm">Token Amount</label>
                        <div className="flex">
                          <input
                            type="number"
                            value={sellAmount}
                            onChange={(e) => setSellAmount(e.target.value)}
                            className="flex-1 px-3 py-2 border rounded-l-md bg-background"
                            min="1"
                            step="1"
                          />
                          <div className="px-3 py-2 border border-l-0 rounded-r-md bg-muted">
                            {selectedToken.symbol}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Estimated ETH: ~{currentPrice ? (Number(sellAmount) / (Number(currentPrice) / 1e18)).toFixed(6) : 'Calculating...'} ETH
                        </p>
                      </div>
                      <Button
                        className="w-full"
                        variant="outline"
                        onClick={handleSellTokens}
                        disabled={isSellPending || isSellConfirming || !selectedToken}
                      >
                        {isSellPending || isSellConfirming ? 'Selling...' : 'Sell Tokens'}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Transaction Status */}
                {(isBuySuccess || isSellSuccess) && (
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-green-800 dark:text-green-200 font-medium">
                      {isBuySuccess ? 'Tokens purchased successfully!' : 'Tokens sold successfully!'}
                    </p>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Transaction hash: {buyHash || sellHash}
                    </p>
                  </div>
                )}

                {/* Market Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-lg border border-[var(--border)]">
                    <p className="text-sm text-muted-foreground">Current Price</p>
                    <p className="text-xl font-semibold">
                      {currentPrice ? `${(Number(currentPrice) / 1e18).toFixed(6)} tokens/ETH` : 'Loading...'}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg border border-[var(--border)]">
                    <p className="text-sm text-muted-foreground">Contract Balance</p>
                    <p className="text-xl font-semibold">
                      {contractBalance ? `${(Number(contractBalance) / 1e18).toFixed(2)} ${selectedToken?.symbol}` : 'Loading...'}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg border border-[var(--border)]">
                    <p className="text-sm text-muted-foreground">Total Supply</p>
                    <p className="text-xl font-semibold">
                      {totalSupply ? `${(Number(totalSupply) / 1e18).toFixed(0)} ${selectedToken?.symbol}` : 'Loading...'}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg border border-[var(--border)]">
                    <p className="text-sm text-muted-foreground">ETH in Contract</p>
                    <p className="text-xl font-semibold">
                      {selectedToken ? 'Check contract balance' : 'Select token'}
                    </p>
                  </div>
                </div>

                {/* Uniswap V3 Liquidity Section */}
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-4">Liquidity Management</h3>
                  <UniswapLiquidityManager
                    tokenAddress={selectedToken.address}
                    tokenSymbol={selectedToken.symbol}
                  />
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center">
                <div className="text-center p-8">
                  <h2 className="text-2xl font-bold mb-2">Select a Token</h2>
                  <p className="text-muted-foreground">Choose a token from the list to view trading options</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}