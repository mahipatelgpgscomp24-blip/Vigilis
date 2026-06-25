import { useState, useEffect, ChangeEvent } from "react";
import { Shield, Volume2, VolumeX, Sun, ChevronDown, Menu, X, Disc } from "lucide-react";
import { sound } from "./SoundService";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeTheme: "cyber-ocean" | "aurora-purple" | "sunset-tech";
  setActiveTheme: (theme: "cyber-ocean" | "aurora-purple" | "sunset-tech") => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  activeTheme,
  setActiveTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSoundMuted, setIsSoundMuted] = useState(sound.getMute());
  const [volume, setVolume] = useState(sound.getVolume());
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  const tabs = [
    { id: "home", label: "Home" },
    { id: "password-lab", label: "Password Lab" },
    { id: "phishing-detective", label: "Phishing Detective" },
    { id: "quiz-arena", label: "Quiz Arena" },
    { id: "why-vigilis", label: "Why VIGILIS?" },
    { id: "developer", label: "About Developer" },
  ];

  // Sync sound service state
  const toggleMute = () => {
    sound.playClick();
    const nextMute = !isSoundMuted;
    sound.setMute(nextMute);
    setIsSoundMuted(nextMute);
  };

  const handleVolumeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    sound.setVolume(val);
    setVolume(val);
    if (val > 0 && isSoundMuted) {
      sound.setMute(false);
      setIsSoundMuted(false);
    }
  };

  const handleTabClick = (tabId: string) => {
    sound.playClick();
    sound.playTransition();
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  const handleThemeChange = (themeName: "cyber-ocean" | "aurora-purple" | "sunset-tech") => {
    sound.playClick();
    sound.playThemeSwitch();
    setActiveTheme(themeName);
  };

  const handleHover = () => {
    sound.playHover();
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-cyber-border bg-slate-950/70 backdrop-blur-md select-none transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo */}
          <div
            id="nav-logo"
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => handleTabClick("home")}
            onMouseEnter={handleHover}
          >
            <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-br from-cyber-bg-secondary to-slate-900 rounded-xl border border-cyber-border shadow-[0_0_15px_rgba(var(--color-bg-primary),0.5)] transition-all duration-300 group-hover:border-cyber-accent group-hover:shadow-[0_0_15px_var(--color-glow)]">
              <Shield className="w-5.5 h-5.5 text-cyber-accent group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 rounded-xl border border-cyber-accent opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300" />
            </div>
            <div>
              <span className="text-xl font-heading font-extrabold tracking-wider bg-gradient-to-r from-slate-100 via-slate-100 to-cyber-accent bg-clip-text text-transparent group-hover:to-cyber-accent-secondary transition-all">
                VIGILIS
              </span>
              <span className="hidden md:block text-[9px] font-mono tracking-widest text-cyber-text-muted">
                STAY ALERT. STAY SECURE.
              </span>
            </div>
          </div>

          {/* Navigation Links - Desktop */}
          <div className="hidden lg:flex space-x-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-link-${tab.id}`}
                  onClick={() => handleTabClick(tab.id)}
                  onMouseEnter={handleHover}
                  className={`px-4 py-2 rounded-lg text-sm font-medium tracking-wide transition-all duration-300 relative ${
                    isActive
                      ? "text-cyber-accent"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/50"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-cyber-accent to-cyber-accent-secondary rounded-full shadow-[0_0_10px_var(--color-glow)]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Controls Console - Themes & Sound */}
          <div className="hidden sm:flex items-center gap-4">
            
            {/* Theme Selector Popover / Badges */}
            <div className="flex items-center gap-1.5 bg-slate-900/60 p-1 rounded-lg border border-cyber-border/40">
              <button
                id="theme-btn-ocean"
                onClick={() => handleThemeChange("cyber-ocean")}
                onMouseEnter={handleHover}
                title="Cyber Ocean Theme"
                className={`w-6 h-6 rounded-md flex items-center justify-center transition-all ${
                  activeTheme === "cyber-ocean"
                    ? "bg-cyan-500/20 border border-cyan-400 scale-110 shadow-[0_0_8px_rgba(6,182,212,0.4)]"
                    : "border border-transparent hover:border-cyan-400/30"
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              </button>
              <button
                id="theme-btn-purple"
                onClick={() => handleThemeChange("aurora-purple")}
                onMouseEnter={handleHover}
                title="Aurora Purple Theme"
                className={`w-6 h-6 rounded-md flex items-center justify-center transition-all ${
                  activeTheme === "aurora-purple"
                    ? "bg-purple-500/20 border border-purple-400 scale-110 shadow-[0_0_8px_rgba(168,85,247,0.4)]"
                    : "border border-transparent hover:border-purple-400/30"
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
              </button>
              <button
                id="theme-btn-orange"
                onClick={() => handleThemeChange("sunset-tech")}
                onMouseEnter={handleHover}
                title="Sunset Tech Theme"
                className={`w-6 h-6 rounded-md flex items-center justify-center transition-all ${
                  activeTheme === "sunset-tech"
                    ? "bg-orange-500/20 border border-orange-400 scale-110 shadow-[0_0_8px_rgba(249,115,22,0.4)]"
                    : "border border-transparent hover:border-orange-400/30"
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
              </button>
            </div>

            {/* Audio Deck */}
            <div
              className="relative flex items-center gap-1.5 p-1 rounded-lg bg-slate-900/60 border border-cyber-border/40"
              onMouseEnter={() => {
                handleHover();
                setShowVolumeSlider(true);
              }}
              onMouseLeave={() => setShowVolumeSlider(false)}
            >
              <button
                id="nav-sound-mute-btn"
                onClick={toggleMute}
                className={`p-1.5 rounded-md hover:bg-slate-800 transition-colors ${
                  isSoundMuted ? "text-rose-400" : "text-cyber-accent"
                }`}
                title={isSoundMuted ? "Unmute Synthesizer" : "Mute Synthesizer"}
              >
                {isSoundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              {/* Volume HUD Slider */}
              <div
                className={`overflow-hidden transition-all duration-300 flex items-center ${
                  showVolumeSlider ? "w-20 px-1 opacity-100" : "w-0 opacity-0 pointer-events-none"
                }`}
              >
                <input
                  id="nav-sound-volume-slider"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyber-accent"
                />
              </div>
            </div>

          </div>

          {/* Hamburger Menu Trigger */}
          <div className="flex lg:hidden items-center gap-3">
            
            {/* Quick theme cycle for mobile */}
            <button
              id="mobile-theme-cycle-btn"
              onClick={() => {
                const nextTheme =
                  activeTheme === "cyber-ocean"
                    ? "aurora-purple"
                    : activeTheme === "aurora-purple"
                    ? "sunset-tech"
                    : "cyber-ocean";
                handleThemeChange(nextTheme);
              }}
              className="p-2 bg-slate-900/80 border border-cyber-border rounded-lg text-slate-300 hover:text-cyber-accent"
              title="Cycle Theme"
            >
              <Sun className="w-4.5 h-4.5" />
            </button>

            {/* Mobile Sound Control */}
            <button
              id="mobile-sound-mute-btn"
              onClick={toggleMute}
              className={`p-2 bg-slate-900/80 border border-cyber-border rounded-lg ${
                isSoundMuted ? "text-rose-400" : "text-cyber-accent"
              }`}
            >
              {isSoundMuted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5" />}
            </button>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 bg-slate-900/80 border border-cyber-border rounded-lg text-slate-300 hover:text-cyber-accent"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 border-b border-cyber-border relative z-50">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`mobile-nav-link-${tab.id}`}
                  onClick={() => handleTabClick(tab.id)}
                  onMouseEnter={handleHover}
                  className={`w-full text-left block px-4 py-3 rounded-lg text-base font-semibold transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-cyber-glass to-transparent border-l-4 border-cyber-accent text-cyber-accent"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/40"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
