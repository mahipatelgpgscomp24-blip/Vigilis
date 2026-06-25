import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import CyberGrid from "./components/CyberGrid";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import PasswordLab from "./components/PasswordLab";
import PhishingDetective from "./components/PhishingDetective";
import QuizArena from "./components/QuizArena";
import WhyVigilis from "./components/WhyVigilis";
import AboutDeveloper from "./components/AboutDeveloper";
import { Shield, Github, ShieldAlert, Cpu, ArrowRight, Mail, Linkedin } from "lucide-react";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("home");
  const [activeTheme, setActiveTheme] = useState<"cyber-ocean" | "aurora-purple" | "sunset-tech">("cyber-ocean");

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  // Determine active theme class
  const getThemeClass = () => {
    switch (activeTheme) {
      case "aurora-purple":
        return "theme-aurora-purple";
      case "sunset-tech":
        return "theme-sunset-tech";
      case "cyber-ocean":
      default:
        return "";
    }
  };

  return (
    <div className={`min-h-screen flex flex-col bg-cyber-bg-primary text-cyber-text transition-all duration-500 relative ${getThemeClass()}`}>
      
      {/* HTML5 Cyber Grid Particle Canvas */}
      <CyberGrid theme={activeTheme} />

      {/* Persistent Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeTheme={activeTheme}
        setActiveTheme={setActiveTheme}
      />

      {/* Main Sandbox Workspace Area */}
      <main className="flex-grow z-10">
        <div className="animate-fadeIn">
          {activeTab === "home" && <Home onNavigate={setActiveTab} />}
          {activeTab === "password-lab" && <PasswordLab />}
          {activeTab === "phishing-detective" && <PhishingDetective />}
          {activeTab === "quiz-arena" && <QuizArena />}
          {activeTab === "why-vigilis" && <WhyVigilis />}
          {activeTab === "developer" && <AboutDeveloper />}
        </div>
      </main>

      {/* Futuristic startup-styled Footer - Premium Glassmorphism Design */}
      <footer className="bg-slate-950/80 backdrop-blur-md border-t border-cyber-border/40 py-12 px-4 sm:px-6 lg:px-8 z-10 relative select-none print:hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: VIGILIS Logo and Branding */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-cyber-accent/10 border border-cyber-border rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(0,242,254,0.15)]">
                <Shield className="w-5 h-5 text-cyber-accent" />
              </div>
              <div>
                <span className="text-base font-heading font-bold text-slate-100 tracking-wider">VIGILIS</span>
                <span className="text-[10px] font-mono text-slate-500 block font-semibold">Stay Alert. Stay Secure.</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              A high-performance interactive sandbox designed to secure digital literacy guidelines across academy networks.
            </p>
            <div className="text-[11px] text-slate-500 font-mono">
              <span className="text-cyber-accent font-bold">&gt; PROJECT: </span>
              <span className="text-slate-300">VIGILIS Cyber Security Awareness Platform</span>
            </div>
          </div>

          {/* Column 2: Developed By Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-cyber-accent uppercase tracking-widest border-b border-slate-900 pb-2">
              Developed By
            </h4>
            <div className="space-y-2 text-xs">
              <p className="font-bold text-slate-200 text-sm">Mahi Patel Vijaykumar</p>
              <div className="text-slate-400 space-y-1">
                <p>Diploma in Computer Engineering</p>
                <p className="text-slate-500">Girls Polytechnic Government College, Surat</p>
              </div>
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  setActiveTab("developer");
                }}
                className="text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer flex items-center gap-1 font-mono text-[10px] pt-1"
              >
                <span>VIEW COMPLETE MATRIX</span>
                <ArrowRight className="w-3 h-3 animate-pulse" />
              </button>
            </div>
          </div>

          {/* Column 3: Clickable secure contact channels */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-cyber-accent uppercase tracking-widest border-b border-slate-900 pb-2">
              Secure Channels
            </h4>
            <div className="flex flex-col gap-2.5">
              <a
                href="mailto:patelmahi1229@gmail.com"
                className="flex items-center gap-2.5 text-xs text-slate-400 hover:text-cyber-accent transition-all duration-300 group"
                title="Click to Email Mahi Patel"
              >
                <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:border-cyber-accent group-hover:text-cyber-accent group-hover:scale-105 transition-all">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono text-[11px] group-hover:underline">patelmahi1229@gmail.com</span>
              </a>

              <a
                href="https://www.linkedin.com/in/mahi-patel-41bb7b371"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-xs text-slate-400 hover:text-[#0077b5] transition-all duration-300 group"
                title="Connect on LinkedIn"
              >
                <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:border-[#0077b5] group-hover:text-[#0077b5] group-hover:scale-105 transition-all">
                  <Linkedin className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono text-[11px] group-hover:underline">mahi-patel-41bb7b371</span>
              </a>
            </div>
          </div>

          {/* Column 4: System Identity & Live Build metrics */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-cyber-accent uppercase tracking-widest border-b border-slate-900 pb-2">
              System Identity
            </h4>
            <div className="space-y-2 text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Status: <strong className="text-emerald-400 font-bold uppercase">Verified</strong></span>
              </div>
              <div className="space-y-1 text-[11px] text-slate-400 pt-1 border-t border-slate-900">
                <p className="text-slate-500 font-semibold uppercase text-[9px] tracking-wider">Deploy Metrics</p>
                <p>Last Modified: June 25, 2026</p>
                <p className="text-cyber-accent/60 text-[9px]">BUILD CORE_SEC_V4.2</p>
              </div>
            </div>
          </div>

        </div>

        {/* Lower row: Copyright and Security indicators */}
        <div className="max-w-7xl mx-auto border-t border-slate-900 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500 select-none">
          <p>© 2026 VIGILIS. All Rights Reserved.</p>
          <div className="flex gap-4 font-mono text-[9px] text-slate-600">
            <span>SECURE CLIENT SANDBOXED FRAMEWORK</span>
            <span>//</span>
            <span>SSL CERTIFIED INTERACTIVE</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
