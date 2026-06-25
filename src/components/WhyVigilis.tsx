import { Shield, ShieldAlert, AlertTriangle, Key, Users, Sparkles, Lightbulb, TrendingUp } from "lucide-react";
import { sound } from "./SoundService";

export default function WhyVigilis() {
  const handleHover = () => {
    sound.playHover();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 select-none relative overflow-hidden">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-cyber-accent/5 rounded-full blur-[100px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-cyber-accent-secondary/5 rounded-full blur-[100px] -z-10 animate-pulse" />

      {/* Hero Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-heading font-extrabold text-slate-100 mb-4 tracking-tight">
          Why <span className="bg-gradient-to-r from-cyber-accent to-cyber-accent-secondary bg-clip-text text-transparent drop-shadow-[0_0_10px_var(--color-glow)]">VIGILIS</span>?
        </h1>
        <p className="text-xs font-mono tracking-[0.25em] text-cyber-accent uppercase font-bold mb-6">
          THE STUDENT CYBERSECURITY DEFENSE PARADIGM
        </p>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Students represent one of the most highly targeted demographics online. Between campus accounts, personal profiles, educational surveys, and casual downloads, securing digital identities is no longer optional—it is a critical necessity.
        </p>
      </div>

      {/* SECTION 1: THE CRISIS (PROBLEM CARDS) */}
      <div className="mb-20">
        <div className="text-center sm:text-left mb-10">
          <h2 className="text-xs font-mono uppercase tracking-widest text-rose-400 font-bold mb-2">The Critical Crisis</h2>
          <p className="text-2xl font-heading font-extrabold text-slate-100">Vulnerabilities Students Face Daily</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            {
              id: "why-phishing",
              title: "Phishing Attacks",
              desc: "Fraudulent emails mimicking college registrars, package trackers, or support agents to harvest private student credentials.",
              color: "border-rose-500/20 hover:border-rose-500/40"
            },
            {
              id: "why-passwords",
              title: "Weak Passwords",
              desc: "Using memorable names, birthdates, or reusing a single common password across multiple academic portals.",
              color: "border-amber-500/20 hover:border-amber-500/40"
            },
            {
              id: "why-social",
              title: "Social Engineering",
              desc: "Bypassing logical rules using artificial pressure, fake emergencies, or mimicking authority figures in emails.",
              color: "border-purple-500/20 hover:border-purple-500/40"
            },
            {
              id: "why-privacy",
              title: "Privacy Risks",
              desc: "Oversharing real-time location tags, timetables, and private information with unrecognized followers on social media.",
              color: "border-cyan-500/20 hover:border-cyan-500/40"
            },
            {
              id: "why-scams",
              title: "Online Scams",
              desc: "Phony student scholarships, giveaway gift-cards, and software torrent downloads that run backdoors on home laptops.",
              color: "border-orange-500/20 hover:border-orange-500/40"
            }
          ].map((item) => (
            <div
              key={item.id}
              id={item.id}
              onMouseEnter={handleHover}
              className={`bg-slate-950/40 backdrop-blur-md rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(0,0,0,0.3)] flex flex-col justify-between ${item.color}`}
            >
              <div>
                <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-400/80 mb-4">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <h3 className="text-slate-100 font-heading font-bold text-sm mb-2">{item.title}</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: HOW VIGILIS HELPS (STORYTELLING + DATA CHANNELS) */}
      <div className="grid lg:grid-cols-12 gap-8 mb-20 items-center">
        
        {/* TEXT EXPLANATIONS (7 COLS) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="text-center sm:text-left mb-6">
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyber-accent font-bold mb-2">The Solution</h2>
            <p className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-100">How VIGILIS Empowers You</p>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed">
            Theoretical learning is often dry and easily forgotten. VIGILIS rejects static reading by introducing <strong>tactile, interactive security playpens</strong>. By actively testing parameters and investigating fraud, you forge real muscle memory.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            {[
              {
                title: "Interactive Labs",
                desc: "Test combinations on entropy meters, run crack-time metrics, and create randomized keys instantly."
              },
              {
                title: "Practical Simulations",
                desc: "Step into an investigator's shoes. Click header envelopes and flag malicious redirect links."
              },
              {
                title: "Gamified Assessments",
                desc: "Challenge your comprehension across 4 crucial student domains under countdown timers."
              },
              {
                title: "Accredited Diplomas",
                desc: "Unlock personalized printable certificates that signify you are an authenticated security champion."
              }
            ].map((sol, idx) => (
              <div key={idx} className="p-4 bg-slate-900/40 rounded-xl border border-cyber-border/20 flex gap-3">
                <div className="w-6 h-6 rounded-full bg-cyber-accent/15 flex items-center justify-center shrink-0 mt-0.5 text-cyber-accent text-[10px] font-mono font-bold">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="text-slate-200 font-bold text-xs">{sol.title}</h4>
                  <p className="text-slate-400 text-[10px] leading-relaxed mt-0.5">{sol.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* VISUAL DATA STORYTELLING (5 COLS) */}
        <div className="lg:col-span-5">
          <div className="bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-6 relative overflow-hidden">
            <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyber-accent" />
              <span>Attack Vectors Distribution</span>
            </h3>
            
            {/* Visual Bar representation */}
            <div className="space-y-4">
              {[
                { label: "Phishing Emails", pct: 85, color: "bg-rose-500", raw: "85% of compromises" },
                { label: "Weak Credentials", pct: 60, color: "bg-amber-500", raw: "60% reuse patterns" },
                { label: "Public Wi-Fi Sniffing", pct: 45, color: "bg-purple-500", raw: "45% MITM captures" },
                { label: "Social Oversharing", pct: 35, color: "bg-cyan-500", raw: "35% coordinate leaks" }
              ].map((bar, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-slate-300">{bar.label}</span>
                    <span className="text-slate-500">{bar.raw}</span>
                  </div>
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden relative">
                    <div
                      className={`h-full ${bar.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-slate-500 leading-relaxed mt-6 text-center">
              *Synthesized statistics highlighting vulnerability ratios compiled from major security research channels.
            </p>
          </div>
        </div>

      </div>

      {/* SECTION 3: VISION STATEMENT */}
      <div className="bg-gradient-to-r from-slate-950/80 to-slate-900/40 border border-cyber-border/40 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden max-w-4xl mx-auto">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-cyber-accent/5 rounded-full blur-[40px] -z-10" />
        
        <div className="w-14 h-14 bg-cyber-accent/10 border border-cyber-accent/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lightbulb className="w-6 h-6 text-cyber-accent" />
        </div>

        <h2 className="text-xs font-mono tracking-[0.3em] text-cyber-accent font-bold uppercase mb-4">THE VIGILIS VISION</h2>
        
        <p className="text-lg sm:text-xl font-heading font-extrabold italic text-slate-100 max-w-2xl mx-auto leading-relaxed">
          &ldquo;To help students become cyber-aware digital citizens through engaging, fully sandboxed, and highly practical cybersecurity education.&rdquo;
        </p>
      </div>

    </div>
  );
}
