import { useState, useEffect } from "react";
import { Lock, Shield, Eye, EyeOff, RefreshCw, Copy, Check, Info, ShieldCheck, ShieldX, Key, AlertTriangle } from "lucide-react";
import { sound } from "./SoundService";

export default function PasswordLab() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [score, setScore] = useState(0); // 0 to 4
  const [crackTime, setCrackTime] = useState("Instantly");
  const [isCopied, setIsCopied] = useState(false);

  // Generator State
  const [genLength, setGenLength] = useState(14);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [generatedPass, setGeneratedPass] = useState("");

  // Sync state stats
  const incrementTestedStats = () => {
    const current = parseInt(localStorage.getItem("stats_passwords_tested") || "0", 10);
    localStorage.setItem("stats_passwords_tested", String(current + 1));
  };

  useEffect(() => {
    analyzePassword(password);
  }, [password]);

  const analyzePassword = (val: string) => {
    if (!val) {
      setScore(0);
      setSuggestions([]);
      setCrackTime("0 seconds");
      return;
    }

    const feedback: string[] = [];
    let s = 0;

    // Rule 1: Length
    if (val.length >= 12) {
      s += 1;
    } else {
      feedback.push("Password is too short (aim for at least 12 characters)");
    }

    // Rule 2: Upper and Lower case
    const hasUpper = /[A-Z]/.test(val);
    const hasLower = /[a-z]/.test(val);
    if (hasUpper && hasLower) {
      s += 1;
    } else {
      feedback.push("Mix both uppercase and lowercase letters");
    }

    // Rule 3: Numbers
    const hasDigit = /[0-9]/.test(val);
    if (hasDigit) {
      s += 1;
    } else {
      feedback.push("Add at least one number (0-9)");
    }

    // Rule 4: Special Characters
    const hasSymbol = /[^A-Za-z0-9]/.test(val);
    if (hasSymbol) {
      s += 1;
    } else {
      feedback.push("Include special symbols (e.g. !@#$*%)");
    }

    // Penalties for weak common combinations
    if (val.toLowerCase() === "password" || val === "123456" || val === "qwerty") {
      s = 0;
      feedback.push("This is a highly targeted, common dictionary word!");
    }

    setScore(s);
    setSuggestions(feedback);

    // Calculate entropy for crack time
    let poolSize = 0;
    if (hasLower) poolSize += 26;
    if (hasUpper) poolSize += 26;
    if (hasDigit) poolSize += 10;
    if (hasSymbol) poolSize += 32;
    if (poolSize === 0) poolSize = 10;

    const entropy = val.length * Math.log2(poolSize);
    
    // Crack speed: 10 billion guesses/sec
    const guesses = Math.pow(2, entropy);
    const seconds = guesses / 10e9;

    let timeText = "";
    if (seconds < 1) {
      timeText = "Instantly";
    } else if (seconds < 60) {
      timeText = `${Math.round(seconds)} seconds`;
    } else if (seconds < 3600) {
      timeText = `${Math.round(seconds / 60)} minutes`;
    } else if (seconds < 86400) {
      timeText = `${Math.round(seconds / 3600)} hours`;
    } else if (seconds < 31536000) {
      timeText = `${Math.round(seconds / 86400)} days`;
    } else if (seconds < 31536000 * 1000) {
      timeText = `${Math.round(seconds / 31536000)} years`;
    } else if (seconds < 31536000 * 1e9) {
      timeText = `${Math.round(seconds / (31536000 * 1000))} thousand years`;
    } else {
      timeText = `${Math.round(seconds / (31536000 * 1e6))} million centuries`;
    }

    setCrackTime(timeText);
  };

  const handleGenerate = () => {
    sound.playClick();
    
    let chars = "";
    if (useLower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (useUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useNumbers) chars += "0123456789";
    if (useSymbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    if (!chars) {
      setGeneratedPass("");
      return;
    }

    let result = "";
    for (let i = 0; i < genLength; i++) {
      const idx = Math.floor(Math.random() * chars.length);
      result += chars[idx];
    }

    setGeneratedPass(result);
    setIsCopied(false);
    
    // Play tailored password generation sound
    sound.playPasswordGenerated();
    if (genLength >= 12) {
      setTimeout(() => sound.playSuccess(), 150);
    } else {
      setTimeout(() => sound.playAlert(), 150);
    }

    incrementTestedStats();
  };

  const handleCopy = (txt: string) => {
    sound.playClick();
    navigator.clipboard.writeText(txt);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleHover = () => {
    sound.playHover();
  };

  const getScoreDetails = () => {
    switch (score) {
      case 4:
        return { label: "EXCELLENT", color: "bg-emerald-500", text: "text-emerald-400", bg: "bg-emerald-950/20" };
      case 3:
        return { label: "STRONG", color: "bg-teal-400", text: "text-teal-400", bg: "bg-teal-950/20" };
      case 2:
        return { label: "MEDIUM", color: "bg-amber-400", text: "text-amber-400", bg: "bg-amber-950/20" };
      case 1:
        return { label: "WEAK", color: "bg-orange-500", text: "text-orange-400", bg: "bg-orange-950/20" };
      case 0:
      default:
        return { label: "CRITICAL VULNERABILITY", color: "bg-rose-500", text: "text-rose-400", bg: "bg-rose-950/20" };
    }
  };

  const scoreDetails = getScoreDetails();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 select-none relative">
      
      {/* Title */}
      <div className="mb-10 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-100 mb-2">
          Password Security Sandbox
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl">
          Understand computational password cracking mechanisms. Test your own combinations locally in a sandboxed client interface or generate military-grade randomized keys.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* INTERACTIVE CONTROLS: LEFT (8 COLS) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Strength Checker Glassmorphism Card */}
          <div className="bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-5.5 h-5.5 text-cyber-accent" />
              <h2 className="text-lg font-heading font-bold text-slate-100">Live Strength Analysis</h2>
            </div>

            <div className="relative mb-6">
              <input
                id="strength-checker-input"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (e.target.value && password.length === 0) {
                    incrementTestedStats();
                  }
                }}
                placeholder="Enter password to test security strength..."
                className="w-full bg-[#001f3f]/30 border border-cyber-border/60 rounded-xl px-5 py-4 font-mono text-slate-200 focus:outline-none focus:border-cyber-accent placeholder:text-slate-500 text-lg transition-all"
              />
              <button
                id="toggle-checker-visibility-btn"
                type="button"
                onClick={() => {
                  sound.playClick();
                  setShowPassword(!showPassword);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-100 hover:bg-slate-800/40 rounded-lg transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {password && (
              <div className="space-y-6 animate-fadeIn">
                {/* Visual score bar */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">ENTROPY RATING</span>
                    <span className={`text-xs font-mono font-bold tracking-wider ${scoreDetails.text}`}>
                      {scoreDetails.label}
                    </span>
                  </div>
                  
                  {/* Score blocks */}
                  <div className="grid grid-cols-4 gap-1.5">
                    {[1, 2, 3, 4].map((step) => (
                      <div
                        key={step}
                        className={`h-2 rounded-full transition-all duration-500 ${
                          score >= step ? scoreDetails.color : "bg-slate-800"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Crack estimate dashboard */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-900/60 rounded-xl border border-cyber-border/30">
                    <span className="text-[10px] font-mono text-slate-500 block mb-1">COMPUTATIONAL CRACK TIME</span>
                    <span className="text-xl font-mono font-bold text-slate-200">{crackTime}</span>
                    <p className="text-[10px] text-slate-500 mt-1">Estimated using brute force at 10B attempts/sec</p>
                  </div>
                  
                  <div className="p-4 bg-slate-900/60 rounded-xl border border-cyber-border/30 flex items-center gap-3">
                    {score >= 3 ? (
                      <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
                    ) : (
                      <ShieldX className="w-8 h-8 text-rose-400 shrink-0" />
                    )}
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 block">FIREWALL COMPLIANCE</span>
                      <span className={`font-semibold text-sm ${score >= 3 ? "text-emerald-400" : "text-rose-400"}`}>
                        {score >= 3 ? "Compliant & Secure" : "Unsecure Key"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Improvement suggestions */}
                {suggestions.length > 0 && (
                  <div className="bg-rose-950/20 border border-rose-500/10 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-rose-400 text-xs font-semibold mb-2.5">
                      <AlertTriangle className="w-4 h-4" />
                      <span>RECOMMENDED IMPROVEMENTS</span>
                    </div>
                    <ul className="space-y-1.5">
                      {suggestions.map((hint, idx) => (
                        <li key={idx} className="text-slate-300 text-xs flex items-start gap-1.5">
                          <span className="text-rose-500 shrink-0">•</span>
                          <span>{hint}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Generator Glassmorphism Card */}
          <div className="bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <Key className="w-5.5 h-5.5 text-cyber-accent" />
              <h2 className="text-lg font-heading font-bold text-slate-100">Military-Grade Password Generator</h2>
            </div>

            {/* Length Control */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2.5 font-mono">
                <span className="text-slate-400">CHARACTER LENGTH</span>
                <span className="text-cyber-accent font-bold text-base">{genLength}</span>
              </div>
              <input
                id="generator-length-slider"
                type="range"
                min="6"
                max="32"
                value={genLength}
                onChange={(e) => {
                  sound.playHover();
                  setGenLength(parseInt(e.target.value));
                }}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyber-accent"
              />
            </div>

            {/* Filters checkboxes */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
                { id: "gen-upper", label: "A-Z (Uppercase)", val: useUpper, setVal: setUseUpper },
                { id: "gen-lower", label: "a-z (Lowercase)", val: useLower, setVal: setUseLower },
                { id: "gen-nums", label: "0-9 (Numbers)", val: useNumbers, setVal: setUseNumbers },
                { id: "gen-syms", label: "!@#$% (Symbols)", val: useSymbols, setVal: setUseSymbols }
              ].map((filter) => (
                <label
                  key={filter.id}
                  className="flex items-center gap-3 p-3 bg-slate-900/60 hover:bg-slate-800/40 border border-cyber-border/30 rounded-xl cursor-pointer select-none transition-colors"
                  onMouseEnter={handleHover}
                >
                  <input
                    id={filter.id}
                    type="checkbox"
                    checked={filter.val}
                    onChange={() => {
                      sound.playClick();
                      filter.setVal(!filter.val);
                    }}
                    className="w-4 h-4 accent-cyber-accent rounded border-cyber-border cursor-pointer"
                  />
                  <span className="text-xs font-medium text-slate-300">{filter.label}</span>
                </label>
              ))}
            </div>

            {/* Generated display box */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 bg-[#001f3f]/30 border border-cyber-border/60 rounded-xl px-4 py-3.5 font-mono text-cyber-accent text-center sm:text-left min-h-[48px] break-all flex items-center justify-center sm:justify-start">
                {generatedPass || <span className="text-slate-500 text-sm">Configure parameters and click generate...</span>}
              </div>
              
              <div className="flex gap-2">
                <button
                  id="generate-password-btn"
                  onClick={handleGenerate}
                  onMouseEnter={handleHover}
                  className="flex-1 sm:flex-initial px-5 py-3.5 bg-gradient-to-r from-cyber-accent to-cyber-accent-secondary text-[#0a1128] font-bold rounded-xl text-sm hover:shadow-[0_0_15px_var(--color-glow)] transition-all flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4 animate-spin-slow" />
                  <span>Generate</span>
                </button>
                {generatedPass && (
                  <button
                    id="copy-generated-btn"
                    onClick={() => handleCopy(generatedPass)}
                    onMouseEnter={handleHover}
                    className="p-3.5 bg-slate-900 hover:bg-slate-800 border border-cyber-border rounded-xl text-slate-300 hover:text-slate-100 transition-colors"
                    title="Copy to clipboard"
                  >
                    {isCopied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                  </button>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* GUIDELINES & THEORY: RIGHT (4 COLS) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick Sandbox Rules */}
          <div className="bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-5 sm:p-6">
            <h3 className="text-slate-100 font-heading font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <Info className="w-4 h-4 text-cyber-accent" />
              <span>Sandbox Policy Rules</span>
            </h3>
            <ul className="space-y-4">
              {[
                {
                  title: "Aim for length",
                  desc: "A minimum of 12 characters dramatically slows down mathematical permutations."
                },
                {
                  title: "Diversity rules",
                  desc: "Mix uppercase letters, lowercase, numeric values, and special symbols."
                },
                {
                  title: "Zero personal tags",
                  desc: "Avoid easily discoverable names, birthdays, pet names, or keyboard streams."
                }
              ].map((rule, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-cyber-accent/15 border border-cyber-accent/40 text-[10px] font-mono font-bold flex items-center justify-center text-cyber-accent shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className="text-slate-200 font-bold text-xs">{rule.title}</h4>
                    <p className="text-slate-400 text-[11px] leading-relaxed">{rule.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* MFA Explained Panel */}
          <div className="bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-5 sm:p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-accent-secondary/5 rounded-full blur-[40px] -z-10" />
            
            <h3 className="text-slate-100 font-heading font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <ShieldCheck className="w-4.5 h-4.5 text-cyber-accent-secondary" />
              <span>MFA: The Vital Layer</span>
            </h3>
            
            <p className="text-slate-300 text-xs leading-relaxed mb-4">
              Even with an incredibly robust and strong password, malicious actors can sometimes compromise systems through database dumps or leaks. 
            </p>
            
            <div className="bg-slate-900/60 p-3 rounded-xl border border-cyber-border/20 text-[11px] text-slate-400 leading-relaxed mb-4">
              <strong>Multi-Factor Authentication (MFA)</strong> adds a secondary randomized time-sensitive key (usually generated on your mobile device) that blocks unauthorized access even if your password gets fully leaked!
            </div>

            <div className="text-[11px] text-cyber-accent-secondary font-mono font-bold">
              SECURITY ADVISORY // ALWAYS ENABLE MFA
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
