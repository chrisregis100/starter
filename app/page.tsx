"use client";

import { COUNTER_ABI } from "@/abi/counter_abi";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { COUNTER_CONTRACT_ADDRESS, myProvider } from "@/lib/utils";
import {
  useAccount,
  useContract,
  useReadContract,
  useSendTransaction,
} from "@starknet-react/core";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Minus, Plus, RefreshCcw, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { Abi, Contract } from "starknet";

export default function Home() {
  const [counter, setCount] = useState(0);
  const [increaseAmount, setIncreaseAmount] = useState(1);
  const [isJsCountLoading, setIsJsCountLoading] = useState(false);

  const {
    data: count,
    isLoading,
    refetch: refetchCount,
    isFetching,
  } = useReadContract({
    abi: COUNTER_ABI as Abi,
    address: COUNTER_CONTRACT_ADDRESS,
    functionName: "get_count",
    args: [],
    refetchInterval: 10000,
  });

  const { address } = useAccount();
  const { contract } = useContract({
    abi: COUNTER_ABI as Abi,
    address: COUNTER_CONTRACT_ADDRESS,
  });

  const { send: increase } = useSendTransaction({
    calls:
      contract && address
        ? [contract.populate("increase_count", [increaseAmount])]
        : undefined,
  });

  const { send: decrease } = useSendTransaction({
    calls:
      contract && address
        ? [contract.populate("decrease_count", [increaseAmount])]
        : undefined,
  });

  async function getjsCount() {
    const contract = new Contract({
      abi: COUNTER_ABI,
      address: COUNTER_CONTRACT_ADDRESS,
      providerOrAccount: myProvider,
    });

    setIsJsCountLoading(true);
    try {
      const result = await contract.get_count();
      return result;
    } finally {
      setIsJsCountLoading(false);
    }
  }

  useEffect(() => {
    getjsCount().then((res) => {
      setCount(Number(res));
    });
  }, []);

  const handleDecrease = () => decrease();
  const handleIncrease = () => increase();

  const isCountLoading = isLoading || isJsCountLoading;
  const displayedCount = count ?? counter;

  return (
    <main className="min-h-screen flex flex-col bg-[#030303] selection:bg-primary/30 overflow-hidden">
      <Navbar />

      {/* Futuristic Background Elements */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="flex-1 relative z-10 flex flex-col items-center justify-center p-6 sm:p-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl w-full space-y-12"
        >
          {/* Header Section */}
          <div className="text-center space-y-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4"
            >
              <Zap className="w-3 h-3" /> Powered by Starknet
            </motion.div>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-gradient starknet-glow">
              STARK COUNTER
            </h1>
            <p className="text-muted-foreground text-lg max-w-sm mx-auto">
              A high-performance decentralized counter built on the future of Ethereum.
            </p>
          </div>

          {/* Main Counter Display */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-purple-500 to-blue-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
            
            <div className="relative glass-card rounded-[2rem] p-8 sm:p-12 flex flex-col items-center justify-center min-h-[300px] border-white/5 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
              
              {isCountLoading ? (
                <div className="flex flex-col items-center gap-4 text-primary/60">
                  <Loader2 className="h-12 w-12 animate-spin" />
                  <span className="text-sm font-medium tracking-widest uppercase">Fetching Vault...</span>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={displayedCount.toString()}
                    initial={{ opacity: 0, scale: 0.5, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.5, filter: "blur(10px)" }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="text-[10rem] sm:text-[12rem] font-black leading-none tracking-tighter tabular-nums text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                  >
                    {displayedCount.toString()}
                  </motion.div>
                </AnimatePresence>
              )}

              <div className="mt-8 flex items-center gap-4 w-full">
                 <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
                 <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/30 whitespace-nowrap">Current Stark State</span>
                 <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
              </div>
            </div>
          </div>

          {/* Control Section */}
          <div className="grid grid-cols-1 gap-6 w-full max-w-md mx-auto">
            <div className="space-y-3">
              <div className="flex justify-between items-end px-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-primary">
                  Transaction Magnitude
                </label>
                <span className="text-xs font-mono text-white/50">{increaseAmount} units</span>
              </div>
              <div className="relative">
                <input
                  type="number"
                  min="1"
                  value={increaseAmount}
                  onChange={(e) => setIncreaseAmount(Number(e.target.value) || 1)}
                  disabled={isCountLoading}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-mono text-lg"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={handleDecrease}
                disabled={isCountLoading}
                variant="outline"
                className="flex-1 h-14 rounded-xl border-white/10 bg-white/[0.01] hover:bg-destructive/10 hover:border-destructive/30 transition-all group shrink-0"
              >
                <Minus className="w-5 h-5 group-hover:scale-125 transition-transform" />
              </Button>
              <Button
                onClick={handleIncrease}
                disabled={isCountLoading}
                className="flex-[3] h-14 rounded-xl bg-primary hover:bg-primary/80 text-white font-bold shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all group shrink-0"
              >
                <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform" />
                INCREASE COUNT
              </Button>
            </div>

            <Button
              onClick={() => refetchCount()}
              variant="ghost"
              disabled={isCountLoading}
              className="w-full h-12 text-white/40 hover:text-white hover:bg-white/5 rounded-xl transition-all"
            >
              <RefreshCcw className={`w-4 h-4 mr-2 ${isFetching ? "animate-spin" : ""}`} />
              <span className="text-xs font-bold uppercase tracking-widest">Synchronize State</span>
            </Button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
