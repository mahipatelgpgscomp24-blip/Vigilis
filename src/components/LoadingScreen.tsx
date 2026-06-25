import { useEffect, useState } from "react";
import { Shield, Cpu, Lock, RefreshCw, Terminal } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const SYSTEM_LOGS = [
  "Initializing VIGILIS Core Engine...",
  "Loading neural password-entropy dictionary...",
  "Caching safe-phishing heuristics...",
  "Setting up localized sandbox environments...",
  "Securing network channels...",
  "Injecting interactive quiz payloads...",
  "Bypassing quantum encryption keys...",
  "System Status: 100% Secure. Enjoy the Sandbox."
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [activeLog, setActiveLog] = useState("");

  useEffect(() => {
    // Increment progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 90);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    // Transition logs based on progress
    const idx = Math.min(
      Math.floor((progress / 100) * SYSTEM_LOGS.length),
      SYSTEM_LOGS.length - 1
    );
    if (idx !== logIndex) {
      setLogIndex(idx);
    }
  }, [progress, logIndex]);

  useEffect(() => {
    setActiveLog(SYSTEM_LOGS[logIndex]);
  }, [logIndex]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070b19] font-sans px-4 select-none">
      {/* Glow Backdrop */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-[100px]" />

      <div className="w-full max-w-md relative flex flex-col items-center">
        {/* Animated Shield Logo */}
        <div className="relative mb-8">
          <div className="absolute -inset-4 bg-cyan-500/20 rounded-full blur-md animate-pulse" />
          <div className="relative w-20 h-20 bg-gradient-to-br from-cyan-900 to-[#0c1938] rounded-2xl flex items-center justify-center border border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
            <Shield className="w-10 h-10 text-cyan-400 animate-pulse" />
          </div>
          {/* Circular progress indicators around shield */}
          <div className="absolute -inset-2 border border-cyan-500/10 rounded-full animate-[spin_10s_linear_infinite]" />
          <div className="absolute -inset-5 border border-dashed border-indigo-500/20 rounded-full animate-[spin_20s_linear_infinite]" />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-heading font-extrabold tracking-widest text-slate-100 uppercase mb-1">
          VIGILIS
        </h1>
        <p className="text-xs font-mono tracking-[0.3em] text-cyan-400 mb-8 uppercase">
          STAY ALERT. STAY SECURE.
        </p>

        {/* Loading Terminal Log */}
        <div className="w-full bg-[#001f3f]/40 backdrop-blur-md rounded-lg border border-cyan-500/10 p-4 mb-6 font-mono text-xs text-slate-300 min-h-[96px] shadow-2xl flex flex-col justify-between">
          <div className="flex items-center gap-2 pb-2 border-b border-cyan-500/10 text-cyan-500/60">
            <Terminal className="w-3.5 h-3.5" />
            <span className="text-[10px] uppercase tracking-wider">Securing Workspace Container</span>
            <span className="ml-auto w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          </div>
          <div className="py-2 flex flex-col gap-1 overflow-hidden h-10">
            <div className="text-cyan-400 line-clamp-2 animate-[pulse_1s_infinite]">
              &gt; {activeLog}
            </div>
          </div>
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>MOD: COMP-ENG-SECTOR</span>
            <span>PORT 3000 // ENCRYPTED</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-800/60 rounded-full h-1.5 overflow-hidden border border-slate-700/20 mb-3 relative">
          <div
            className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full transition-all duration-100 ease-out shadow-[0_0_10px_rgba(6,182,212,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Progress counter */}
        <div className="flex items-center justify-between w-full font-mono text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <RefreshCw className="w-3 h-3 text-cyan-400 animate-spin" />
            <span>CRITICAL_BOOT_FLOW</span>
          </div>
          <span className="text-cyan-400 font-bold text-sm tracking-wider">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
