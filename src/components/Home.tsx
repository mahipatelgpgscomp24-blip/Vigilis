import { useEffect, useState } from "react";
import { Shield, Lock, Eye, BookOpen, Award, CheckCircle2, ShieldAlert, Cpu, Users, ChevronRight } from "lucide-react";
import { sound } from "./SoundService";

interface HomeProps {
  onNavigate: (tabId: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  // Read state statistics and achievements from localStorage for live reactivity!
  const [stats, setStats] = useState({
    threats: 4182403,
    passwords: 18492,
    students: 15402,
    certificates: 1482
  });

  const [achievements, setAchievements] = useState({
    explorer: false,
    hunter: false,
    guardian: false
  });

  useEffect(() => {
    // Load local storage to check for actual user activity
    const checkedExplorer = localStorage.getItem("achievement_explorer") === "true";
    const checkedHunter = localStorage.getItem("achievement_hunter") === "true";
    const checkedGuardian = localStorage.getItem("achievement_guardian") === "true";
    
    // Also load interactive counters
    const pwTestedCount = parseInt(localStorage.getItem("stats_passwords_tested") || "0", 10);
    const certGeneratedCount = parseInt(localStorage.getItem("stats_certificates_issued") || "0", 10);

    setAchievements({
      explorer: checkedExplorer,
      hunter: checkedHunter,
      guardian: checkedGuardian
    });

    setStats(prev => ({
      ...prev,
      passwords: prev.passwords + pwTestedCount,
      certificates: prev.certificates + certGeneratedCount,
    }));

    // Slowly increment threats and students dynamically for sci-fi atmosphere
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        threats: prev.threats + Math.floor(Math.random() * 3) + 1,
        students: prev.students + (Math.random() > 0.85 ? 1 : 0)
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleStartLearning = () => {
    sound.playClick();
    sound.playTransition();
    onNavigate("password-lab");
  };

  const handleExploreFeatures = () => {
    sound.playClick();
    const dashboardSection = document.getElementById("dashboard-section");
    if (dashboardSection) {
      dashboardSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCardClick = (tabId: string) => {
    sound.playClick();
    sound.playTransition();
    onNavigate(tabId);
  };

  const handleHover = () => {
    sound.playHover();
  };

  return (
    <div className="w-full relative select-none pb-20 overflow-x-hidden">
      
      {/* Glow Orbs */}
      <div className="absolute top-20 right-10 w-[450px] h-[450px] bg-cyber-accent/10 rounded-full blur-[130px] -z-10 animate-[pulse_6s_infinite]" />
      <div className="absolute top-[40rem] left-[-100px] w-[500px] h-[500px] bg-cyber-accent-secondary/10 rounded-full blur-[150px] -z-10 animate-[pulse_8s_infinite]" />

      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-24 md:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Animated Cyber Shield Indicator */}
        <div className="relative mb-10 group" onMouseEnter={handleHover}>
          <div className="absolute -inset-1.5 bg-gradient-to-r from-cyber-accent to-cyber-accent-secondary rounded-full blur-xl opacity-30 group-hover:opacity-75 transition-opacity duration-700 animate-pulse" />
          <div className="relative w-28 h-28 bg-[#0a142c]/90 rounded-full border border-cyber-border flex items-center justify-center shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:border-cyber-accent">
            {/* Pulsing rings */}
            <span className="absolute inset-0 rounded-full border-2 border-dashed border-cyber-accent/20 animate-[spin_35s_linear_infinite]" />
            <span className="absolute -inset-4 rounded-full border border-dashed border-cyber-accent-secondary/15 animate-[spin_55s_linear_infinite]" />
            
            {/* Golden Shield */}
            <Shield className="w-12 h-12 text-cyber-accent group-hover:text-cyber-accent-secondary transition-colors duration-500" />
          </div>
          {/* Rotating satellite nodes */}
          <div className="absolute top-1 left-2 w-3 h-3 bg-cyber-accent rounded-full animate-ping opacity-70" />
          <div className="absolute bottom-2 right-1 w-2.5 h-2.5 bg-cyber-accent-secondary rounded-full animate-pulse" />
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight text-slate-100 max-w-4xl leading-[1.1] mb-6">
          Defend Your Digital Space with <span className="bg-gradient-to-r from-cyber-accent via-slate-100 to-cyber-accent-secondary bg-clip-text text-transparent drop-shadow-[0_0_15px_var(--color-glow)]">VIGILIS</span>
        </h1>

        {/* Tagline */}
        <p className="text-cyan-400 font-mono tracking-[0.35em] text-sm sm:text-base font-bold uppercase mb-4">
          Stay Alert. Stay Secure.
        </p>

        {/* Short awareness context */}
        <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed mb-10">
          An interactive, gamified cybersecurity training ground designed specifically for students. 
          Analyze complex passwords, investigate real-world email scams, earn legendary status badges, 
          and download authenticated security completion certificates.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            id="hero-start-btn"
            onClick={handleStartLearning}
            onMouseEnter={handleHover}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-cyber-accent to-cyber-accent-secondary text-[#0a1128] hover:shadow-[0_0_25px_var(--color-glow)] transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Start Learning
          </button>
          <button
            id="hero-explore-btn"
            onClick={handleExploreFeatures}
            onMouseEnter={handleHover}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-slate-900/60 border border-cyber-border hover:bg-slate-800/80 hover:text-slate-100 text-slate-300 transition-all duration-300"
          >
            Explore Interactive Features
          </button>
        </div>
      </section>

      {/* STATS DASHBOARD SECTION */}
      <section id="dashboard-section" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-cyber-accent font-bold mb-2">Live Security Telemetry</h2>
          <p className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-100">Global Sandbox Counter</p>
        </div>

        {/* Responsive Stats Box */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            {
              id: "stat-threats",
              label: "Threats Blocked",
              val: stats.threats.toLocaleString(),
              icon: ShieldAlert,
              color: "text-rose-500",
              desc: "Simulated attacks neutralized"
            },
            {
              id: "stat-passwords",
              label: "Passwords Tested",
              val: stats.passwords.toLocaleString(),
              icon: Lock,
              color: "text-emerald-400",
              desc: "Real-time key combinations"
            },
            {
              id: "stat-students",
              label: "Students Trained",
              val: stats.students.toLocaleString(),
              icon: Users,
              color: "text-cyan-400",
              desc: "Active safety certificates"
            },
            {
              id: "stat-certificates",
              label: "Certificates Signed",
              val: stats.certificates.toLocaleString(),
              icon: Award,
              color: "text-amber-400",
              desc: "Earned security champions"
            }
          ].map((stat) => (
            <div
              key={stat.label}
              id={stat.id}
              className="bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-5 sm:p-6 transition-all duration-300 hover:border-cyber-accent/40 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(0,0,0,0.3)] relative group overflow-hidden"
              onMouseEnter={handleHover}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-accent/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                <stat.icon className={`w-5 h-5 ${stat.color} group-hover:scale-110 transition-transform`} />
              </div>
              <div className="text-xl sm:text-3xl font-mono font-extrabold text-slate-100 mb-1 tracking-tight">
                {stat.val}
              </div>
              <div className="text-[10px] text-slate-500">{stat.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CORE MODULES (FEATURE CARDS) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-cyber-accent font-bold mb-2">Sandbox Labs</h2>
            <p className="text-3xl font-heading font-extrabold text-slate-100">Interactive Cybersecurity Modules</p>
          </div>
          <p className="text-slate-400 text-sm max-w-md mt-2 md:mt-0">
            Click into our custom labs to test combinations, spot scams, and challenge yourself. Get certified in minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Card 1: Password Lab */}
          <div
            id="card-password-lab"
            onClick={() => handleCardClick("password-lab")}
            onMouseEnter={handleHover}
            className="group bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 hover:border-cyan-400/40 p-6 sm:p-8 cursor-pointer hover:shadow-[0_15px_30px_-5px_rgba(6,182,212,0.15)] transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="w-14 h-14 bg-cyan-950/60 rounded-xl border border-cyan-500/20 flex items-center justify-center mb-6 group-hover:border-cyan-400 transition-colors">
              <Lock className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-xl font-heading font-bold text-slate-100 mb-3 group-hover:text-cyan-400 transition-colors">
              Password Strength Lab
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Test password entropy, run crack-time algorithms, and use our random custom password generator. Learn how secure MFA saves accounts.
            </p>
            <div className="flex items-center text-xs font-mono font-bold text-cyan-400 gap-1 mt-auto">
              <span>INITIALIZE LAB</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Phishing Detective */}
          <div
            id="card-phishing-detective"
            onClick={() => handleCardClick("phishing-detective")}
            onMouseEnter={handleHover}
            className="group bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 hover:border-purple-400/40 p-6 sm:p-8 cursor-pointer hover:shadow-[0_15px_30px_-5px_rgba(168,85,247,0.15)] transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="w-14 h-14 bg-purple-950/60 rounded-xl border border-purple-500/20 flex items-center justify-center mb-6 group-hover:border-purple-400 transition-colors">
              <Eye className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-heading font-bold text-slate-100 mb-3 group-hover:text-purple-400 transition-colors">
              Phishing Detective
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Step into an investigator's shoes. Click headers, audit hyperlinks, inspect suspicious payloads, and decide if simulated emails are secure or scams.
            </p>
            <div className="flex items-center text-xs font-mono font-bold text-purple-400 gap-1 mt-auto">
              <span>LAUNCH SIMULATOR</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: Quiz Arena */}
          <div
            id="card-quiz-arena"
            onClick={() => handleCardClick("quiz-arena")}
            onMouseEnter={handleHover}
            className="group bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 hover:border-amber-400/40 p-6 sm:p-8 cursor-pointer hover:shadow-[0_15px_30px_-5px_rgba(245,158,11,0.15)] transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="w-14 h-14 bg-amber-950/60 rounded-xl border border-amber-500/20 flex items-center justify-center mb-6 group-hover:border-amber-400 transition-colors">
              <Award className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="text-xl font-heading font-bold text-slate-100 mb-3 group-hover:text-amber-400 transition-colors">
              Certified Quiz Arena
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Prove your security literacy across 4 comprehensive domains. Achieve a score of 3/5 or above to unlock a custom printable and shareable certificate.
            </p>
            <div className="flex items-center text-xs font-mono font-bold text-amber-400 gap-1 mt-auto">
              <span>ENTER ARENA</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>
      </section>

      {/* ACHIEVEMENT SHOWCASE */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950/60 border border-cyber-border/40 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          {/* Backdrop shine */}
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyber-accent/5 rounded-full blur-[90px] -z-10" />

          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-cyber-accent font-bold mb-2">Trophies & Gamification</h2>
            <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-100 mb-3">Your Security Achievements</h3>
            <p className="text-slate-400 text-sm">
              Your badges dynamically unlock based on sandbox results inside the certified **Quiz Arena**. Complete test levels to fill your case!
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            
            {/* Badge 1: Security Explorer */}
            <div
              id="achievement-badge-explorer"
              className={`bg-[#001f3f]/10 border rounded-2xl p-6 text-center flex flex-col items-center transition-all ${
                achievements.explorer
                  ? "border-cyan-500/40 bg-cyan-950/10 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
                  : "border-slate-800/40 grayscale opacity-40"
              }`}
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                achievements.explorer ? "bg-cyan-500/20 text-cyan-400" : "bg-slate-800 text-slate-500"
              }`}>
                <BookOpen className="w-8 h-8" />
              </div>
              <h4 className="text-slate-100 font-bold font-heading mb-1 text-sm sm:text-base">Security Explorer</h4>
              <p className="text-slate-400 text-xs mb-3">Score 3/5 in any category</p>
              <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase ${
                achievements.explorer ? "bg-cyan-400/20 text-cyan-300" : "bg-slate-800 text-slate-500"
              }`}>
                {achievements.explorer ? "UNLOCKED" : "LOCKED"}
              </span>
            </div>

            {/* Badge 2: Phishing Hunter */}
            <div
              id="achievement-badge-hunter"
              className={`bg-[#001f3f]/10 border rounded-2xl p-6 text-center flex flex-col items-center transition-all ${
                achievements.hunter
                  ? "border-purple-500/40 bg-purple-950/10 shadow-[0_0_15px_rgba(168,85,247,0.1)]"
                  : "border-slate-800/40 grayscale opacity-40"
              }`}
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                achievements.hunter ? "bg-purple-500/20 text-purple-400" : "bg-slate-800 text-slate-500"
              }`}>
                <Eye className="w-8 h-8" />
              </div>
              <h4 className="text-slate-100 font-bold font-heading mb-1 text-sm sm:text-base">Phishing Hunter</h4>
              <p className="text-slate-400 text-xs mb-3">Score 4/5 in any category</p>
              <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase ${
                achievements.hunter ? "bg-purple-400/20 text-purple-300" : "bg-slate-800 text-slate-500"
              }`}>
                {achievements.hunter ? "UNLOCKED" : "LOCKED"}
              </span>
            </div>

            {/* Badge 3: Cyber Guardian */}
            <div
              id="achievement-badge-guardian"
              className={`bg-[#001f3f]/10 border rounded-2xl p-6 text-center flex flex-col items-center transition-all ${
                achievements.guardian
                  ? "border-amber-500/40 bg-amber-950/10 shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                  : "border-slate-800/40 grayscale opacity-40"
              }`}
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                achievements.guardian ? "bg-amber-500/20 text-amber-400" : "bg-slate-800 text-slate-500"
              }`}>
                <Shield className="w-8 h-8" />
              </div>
              <h4 className="text-slate-100 font-bold font-heading mb-1 text-sm sm:text-base">Cyber Guardian</h4>
              <p className="text-slate-400 text-xs mb-3">Score 5/5 perfect score</p>
              <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase ${
                achievements.guardian ? "bg-amber-400/20 text-amber-300" : "bg-slate-800 text-slate-500"
              }`}>
                {achievements.guardian ? "UNLOCKED" : "LOCKED"}
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* QUICK SECURITY TIPS SLIDER */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-cyber-border bg-slate-950/20 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle2 className="w-5 h-5 text-cyber-accent" />
            <h4 className="text-xs font-mono font-bold tracking-wider uppercase text-cyber-accent">Securing the Sandbox Tips</h4>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            <strong>Pro Tip:</strong> Always make sure to look at the exact domain of the links you are clicking! Phishing emails love to mimic standard subdomains using typos (e.g., <code>google.support-verify.com</code> instead of <code>support.google.com</code>). Verify sender SPF configurations and keep Multi-Factor Authentication (MFA) enabled on all of your student logs.
          </p>
        </div>
      </section>

    </div>
  );
}
