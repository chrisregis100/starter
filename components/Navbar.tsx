"use client";

import { useAccount } from "@starknet-react/core";
import { Shield, Wallet } from "lucide-react";
import { useState } from "react";
import { ConnectModal } from "./ConnectModal";
import { DisconnectModal } from "./DisconnectModal";
import { TokenBalance } from "./TokenBalance";
import { Button } from "./ui/button";

export function Navbar() {
  const { isConnected, address } = useAccount();
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [isDisconnectOpen, setIsDisconnectOpen] = useState(false);

  const handleWalletClick = () => {
    if (isConnected) {
      setIsDisconnectOpen(true);
    } else {
      setIsConnectOpen(true);
    }
  };

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
        <div className="glass-card rounded-[2rem] px-6 py-3 flex items-center justify-between border-white/5">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black tracking-tighter text-white leading-none">
                STARK
              </span>
              <span className="text-[10px] font-bold text-primary tracking-widest leading-none">
                AFRICA
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {isConnected && (
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <TokenBalance />
              </div>
            )}
            
            <Button
              onClick={handleWalletClick}
              className={`rounded-xl font-bold gap-2 transition-all duration-300 h-10 px-6 ${
                isConnected 
                  ? "bg-white/5 hover:bg-white/10 text-white border border-white/10" 
                  : "bg-primary hover:bg-primary/80 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]"
              }`}
            >
              <Wallet className="h-4 w-4" />
              {isConnected && address ? (
                <span className="font-mono text-xs">
                  {address.slice(0, 6)}...{address.slice(-4)}
                </span>
              ) : (
                <span className="text-xs uppercase tracking-widest">Connect</span>
              )}
            </Button>
          </div>
        </div>
      </nav>

      <ConnectModal
        isOpen={isConnectOpen}
        onClose={() => setIsConnectOpen(false)}
      />
      <DisconnectModal
        isOpen={isDisconnectOpen}
        onClose={() => setIsDisconnectOpen(false)}
      />
    </>
  );
}
