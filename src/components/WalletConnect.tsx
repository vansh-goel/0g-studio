'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { Button } from '@/components/ui/button';

interface WalletConnectProps {
    onConnect?: () => void;
}

export function WalletConnect({ onConnect }: WalletConnectProps) {
    const { address, isConnected } = useAccount();
    const { connect, connectors, isPending } = useConnect();
    const { disconnect } = useDisconnect();

    if (isConnected) {
        return (
            <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
                <Button variant="outline" size="sm" onClick={() => disconnect()}>
                    Disconnect
                </Button>
            </div>
        );
    }

    return (
        <div className="flex gap-2">
            {connectors.map((connector) => (
                <Button
                    key={connector.uid}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                        connect({ connector });
                        onConnect?.();
                    }}
                    disabled={isPending}
                >
                    {connector.name}
                </Button>
            ))}
        </div>
    );
}
