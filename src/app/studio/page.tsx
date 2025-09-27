"use client";

import { useEffect } from "react";
import { useAccount } from "wagmi";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { WalletConnect } from "@/components/WalletConnect";

// Import the main page content which has the image editing functionality
import MainPage from "../page";

const ThemeToggle = dynamic(
  () => import("@/components/theme-toggle").then((mod) => ({ default: mod.ThemeToggle })),
  {
    ssr: false,
    loading: () => (
      <div className="h-9 w-20 rounded-full border border-[var(--border)] bg-[var(--card)] opacity-80" aria-hidden />
    ),
  }
);

export default function StudioPage() {
  const { isConnected } = useAccount();
  const router = useRouter();

  // Redirect to landing page if not connected
  useEffect(() => {
    if (!isConnected) {
      router.push("/landing");
    }
  }, [isConnected, router]);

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
              <a href="/profile" className="text-sm font-medium hover:text-primary">Profile</a>
            </nav>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <WalletConnect />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Simplified */}
      <main className="flex-1">
        <MainPage />
      </main>
    </div>
  );
}