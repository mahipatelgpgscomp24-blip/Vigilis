import { useState, useEffect } from "react";
import { Mail, CheckCircle, ShieldAlert, FileText, Globe, AlertOctagon, HelpCircle, ArrowRight, RefreshCw, Clock, Sparkles } from "lucide-react";
import { sound } from "./SoundService";

// Email scenarios for the Investigation Lab
const EMAILS_DB = [
  {
    id: "scam-dhl",
    senderName: "DHL Express Delivery",
    senderEmail: "tracking-delivery@dhl-parcel-tracking-service.com",
    subject: "ACTION REQUIRED: Redelivery fee pending for Parcel #DHL-9812-US",
    date: "Today, 10:42 AM",
    body: "Dear Customer,\n\nWe attempted to deliver your parcel #DHL-9812-US today but the address was incomplete. A small processing fee of $2.99 is required to reschedule redelivery.\n\nPlease complete the verification details within 24 hours to prevent the parcel from being returned to the sender.",
    buttonText: "Pay Verification Fee & Redeliver",
    linkUrl: "http://dhl-parcel-tracking-service.com/pay/secured-payment-portal",
    attachment: "dhl_invoice_slip.pdf.exe",
    isPhishing: true,
    threatScore: 95,
    senderRating: "Suspicious",
    indicators: [
      "The sender address uses an unverified external domain 'dhl-parcel-tracking-service.com' rather than 'dhl.com'.",
      "The link url is non-SSL (http) and points to a generic unverified billing portal.",
      "The attachment has a double extension ending in '.pdf.exe', which is a hidden executable payload designed to download keyloggers.",
      "Creates artificial urgency ('within 24 hours') to bypass your critical logic."
    ],
    explanation: "This is a classic Phishing attack mimicking delivery services. DHL will never request delivery fees via shady double-extension executables or link you to non-secure external payment hubs. Always check the official website or call customer care directly."
  },
  {
    id: "scam-google",
    senderName: "Google Account Protection",
    senderEmail: "no-reply@g00gle-securityalert.com",
    subject: "SECURITY ALERT: Critical login blocked on your account",
    date: "Yesterday, 6:15 PM",
    body: "Google blocked a suspicious sign-in attempt from IP: 185.220.101.4 (Kiev, Ukraine) trying to harvest your private session cookies.\n\nIf this was not you, you MUST instantly secure your passwords using our secure authentication shield link below to prevent account deletion.",
    buttonText: "Secure Passwords Now",
    linkUrl: "http://g00gle-securityalert.com/shield/auth-restore",
    attachment: null,
    isPhishing: true,
    threatScore: 85,
    senderRating: "High Threat",
    indicators: [
      "The sender domain is misspelled (look closely: 'g00gle' with zeros instead of 'o's). This is typosquatting.",
      "The anchor button redirects to a domain mimicking Google to harvest your real login credentials.",
      "Threatens catastrophic outcome ('prevent account deletion') if you don't act instantly."
    ],
    explanation: "This is a typosquatted phishing email mimicking a Google Security Alert. Attackers use zero-based spelling (g00gle) to trick inattentive readers into inputting their real passwords on a mock login page. Authentic Google alerts are dispatched exclusively from 'google.com' domains and never threaten instant account deletion."
  },
  {
    id: "legit-university",
    senderName: "Prof. Sarah Jenkins (GPG)",
    senderEmail: "sjenkins@gpgc.edu.in",
    subject: "Academic Research Survey: Student Cyber Literacy 2026",
    date: "2 days ago",
    body: "Hello Students,\n\nAs part of our academic study on student digital literacy, we are collecting data regarding online browsing behavior.\n\nThe questionnaire takes roughly 5 minutes and is fully anonymous. We highly appreciate your support in this research.",
    buttonText: "Access Student Survey",
    linkUrl: "https://surveys.gpgc.edu.in/cyber-literacy-2026",
    attachment: "cyber_literacy_curriculum_outline.pdf",
    isPhishing: false,
    threatScore: 5,
    senderRating: "Verified Academic",
    indicators: [
      "The email originates from a fully authenticated educational subdomain ('@gpgc.edu.in') which matches our actual college network.",
      "The survey button points securely to an encrypted SSL HTTPS connection on the verified campus survey portal.",
      "No urgency, threats of account termination, or high-risk executable attachments present."
    ],
    explanation: "This email is legitimate. It matches academic channels, uses the certified college extension (edu.in) over secure HTTPS, provides an authentic academic research scope, and includes a safe PDF attachment. It is marked SAFE."
  }
];

// Phishing MCQs Quiz Database
const PHISHING_QUIZ_QUESTIONS = [
  {
    question: "What does the term 'Spear Phishing' mean?",
    options: [
      "A technique that targets any computer globally with generic lottery winnings emails.",
      "A highly targeted phishing campaign focused on a specific individual or organization.",
      "Using antivirus scanners to find network trojans.",
      "Clicking spam popups to win gift cards."
    ],
    answer: 1,
    explanation: "Spear Phishing targets custom individuals/organizations using highly specific background context (like mimicking a colleague or professor) to increase success rates."
  },
  {
    question: "You get an email from your bank claiming your card is locked, but the sender domain is '@secureservice-bank.com'. What should you do?",
    options: [
      "Click the link immediately to prevent credit score penalties.",
      "Reply with your full card number and PIN to verify identity.",
      "Ignore the link. Navigate to the bank's official website manually or call the official number on the back of your card.",
      "Forward it to your friends to see if their cards are locked too."
    ],
    answer: 2,
    explanation: "Shady secondary domains like '@secureservice-bank.com' are designed to mimic bank portals. Always access bank settings manually through verified URLs."
  },
  {
    question: "What is 'Typosquatting' in cyber attacks?",
    options: [
      "Registering domains with common typos of trusted brands (e.g., faceb00k.com) to deceive targets.",
      "Using keyboards with customized layout mapping.",
      "Sending physical letters with malware USB keys inside.",
      "Overloading website servers using botnets."
    ],
    answer: 0,
    explanation: "Typosquatting takes advantage of human oversight. Attackers register similar looking names (e.g. g00gle.com, faceb00k.com) so users don't notice the fraud."
  },
  {
    question: "Which of the following file extensions is extremely dangerous to run from an unknown attachment?",
    options: [
      ".png - standard raster image files",
      ".mp3 - common compressed digital audio tracks",
      ".exe or .bat - script and binary executables",
      ".txt - unformatted plain text strings"
    ],
    answer: 2,
    explanation: ".exe (Executable) and .bat (Batch file) extensions execute system-level scripts immediately, granting remote access or installing spyware on your computer."
  },
  {
    question: "How can you tell if a website login form is generally encrypted with SSL?",
    options: [
      "The title of the page is written in uppercase.",
      "The URL prefix reads 'https://' with a security padlock icon in the browser address bar.",
      "The background color is dark blue.",
      "The button has an animated pulsing effect."
    ],
    answer: 1,
    explanation: "'https' (Hypertext Transfer Protocol Secure) indicates data exchanged is encrypted using SSL/TLS, preventing network packet sniffing."
  }
];

export default function PhishingDetective() {
  // Simulator State
  const [activeEmailIdx, setActiveEmailIdx] = useState(0);
  const [selectedInceptions, setSelectedInceptions] = useState<string[]>([]);
  const [analyzed, setAnalyzed] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [userDecision, setUserDecision] = useState<boolean | null>(null); // true=Phishing, false=Safe
  const [isDecisionCorrect, setIsDecisionCorrect] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  // Quiz State
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timer, setTimer] = useState(15);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  const email = EMAILS_DB[activeEmailIdx];

  // Simulator link inspection toggles
  const toggleInception = (field: string) => {
    sound.playClick();
    if (selectedInceptions.includes(field)) {
      setSelectedInceptions(prev => prev.filter(item => item !== field));
    } else {
      setSelectedInceptions(prev => [...prev, field]);
    }
  };

  const handleAnalyzeEmail = () => {
    sound.playClick();
    sound.playInvestigation();
    setIsScanning(true);
    
    setTimeout(() => {
      sound.playEmailAnalysis();
      setIsScanning(false);
      setAnalyzed(true);
      // Automatically toggle all fields for review
      setSelectedInceptions(["sender", "link", "attachment"]);
    }, 1800);
  };

  const handleDecision = (decision: boolean) => {
    sound.playClick();
    setUserDecision(decision);
    const correct = decision === email.isPhishing;
    setIsDecisionCorrect(correct);
    setShowExplanation(true);

    if (correct) {
      sound.playSuccess();
      // Unlock achievement if they pass
      localStorage.setItem("achievement_hunter", "true");
    } else {
      sound.playAlert();
    }
  };

  const handleNextEmail = () => {
    sound.playClick();
    setActiveEmailIdx(prev => (prev + 1) % EMAILS_DB.length);
    setSelectedInceptions([]);
    setAnalyzed(false);
    setShowExplanation(false);
    setUserDecision(null);
    setIsDecisionCorrect(null);
  };

  // Quiz Arena timers and triggers
  useEffect(() => {
    let interval: any;
    if (quizStarted && !quizCompleted && !answered) {
      interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            handleQuizAnswer(-1); // timeout
            return 15;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [quizStarted, quizCompleted, answered]);

  const handleStartQuiz = () => {
    sound.playClick();
    sound.playTransition();
    setQuizStarted(true);
    setCurrentQ(0);
    setQuizScore(0);
    setQuizCompleted(false);
    setTimer(15);
    setAnswered(false);
    setSelectedOption(null);
  };

  const handleQuizAnswer = (optIdx: number) => {
    if (answered) return;
    setSelectedOption(optIdx);
    setAnswered(true);

    const q = PHISHING_QUIZ_QUESTIONS[currentQ];
    if (optIdx === q.answer) {
      sound.playCorrect();
      setQuizScore(prev => prev + 1);
    } else {
      sound.playIncorrect();
    }
  };

  const handleNextQuestion = () => {
    sound.playClick();
    if (currentQ < PHISHING_QUIZ_QUESTIONS.length - 1) {
      setCurrentQ(prev => prev + 1);
      setTimer(15);
      setSelectedOption(null);
      setAnswered(false);
    } else {
      sound.playLevelUp();
      setQuizCompleted(true);
      // Unlock explorer badge if they scored at least 3
      if (quizScore >= 3) {
        localStorage.setItem("achievement_explorer", "true");
      }
      if (quizScore === 5) {
        localStorage.setItem("achievement_guardian", "true");
      }
    }
  };

  const handleHover = () => {
    sound.playHover();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 select-none relative">
      
      {/* Title */}
      <div className="mb-10 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-100 mb-2">
          Phishing Detective Lab
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl">
          Phishing is the number one threat vectors facing modern students. Analyze suspicious emails, inspect technical properties, and quiz your awareness.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: INVESTIGATION LAB (8 COLS) */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Investigation Lab Core Card */}
          <div className="bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-6 sm:p-8">
            
            {/* Header with selector */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-cyber-border/40 mb-6">
              <div className="flex items-center gap-3">
                <Mail className="w-5.5 h-5.5 text-cyber-accent" />
                <h2 className="text-lg font-heading font-bold text-slate-100">Email Investigation Simulator</h2>
              </div>
              
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  id="simulator-next-email-btn"
                  onClick={handleNextEmail}
                  onMouseEnter={handleHover}
                  className="w-full sm:w-auto px-4 py-2 bg-slate-900 border border-cyber-border hover:bg-slate-800 rounded-xl text-xs font-mono font-bold text-slate-300 flex items-center justify-center gap-2 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Cycle Next Case ({activeEmailIdx + 1}/{EMAILS_DB.length})</span>
                </button>
              </div>
            </div>

            {/* Email Shell Display */}
            <div className="bg-[#020713] rounded-2xl border border-slate-800 overflow-hidden shadow-2xl mb-6">
              {/* Email Client Header bar */}
              <div className="bg-slate-900/80 px-4 py-3 flex items-center gap-2 border-b border-slate-800">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-[10px] font-mono text-slate-500 ml-4">INBOX // SANDBOX SECURE ENVELOPE</span>
              </div>

              {/* Email content */}
              <div className="p-4 sm:p-6 space-y-4">
                
                {/* Sender block */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/40 p-3 rounded-xl border border-slate-800/40 relative">
                  <div>
                    <div className="text-xs text-slate-500">From:</div>
                    <div className="font-bold text-slate-200 text-sm">{email.senderName}</div>
                    
                    {/* Real-time inspectable address toggle */}
                    <div className={`mt-1 text-xs font-mono break-all cursor-help px-2 py-0.5 rounded border inline-block transition-colors ${
                      selectedInceptions.includes("sender") 
                        ? "bg-rose-500/10 text-rose-400 border-rose-500/30"
                        : "bg-slate-950/60 text-slate-400 border-slate-800 hover:border-cyan-500/30"
                    }`}
                    onClick={() => toggleInception("sender")}
                    title="Click to audit sender signature details"
                    >
                      &lt;{email.senderEmail}&gt;
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] font-mono text-slate-500">{email.date}</span>
                  </div>
                </div>

                {/* Subject Line */}
                <div className="p-3 bg-slate-900/20 rounded-xl border border-slate-800/20">
                  <span className="text-xs text-slate-500 block">Subject:</span>
                  <span className="font-bold text-slate-200 text-sm leading-snug">{email.subject}</span>
                </div>

                {/* Body Content */}
                <div className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed py-3 font-sans">
                  {email.body}
                </div>

                {/* Simulated action button link */}
                <div className="py-4 text-center sm:text-left">
                  <div
                    id="simulator-action-link"
                    className={`inline-block px-5 py-3 rounded-xl font-bold text-xs select-none cursor-help transition-all duration-300 ${
                      selectedInceptions.includes("link")
                        ? "bg-rose-500/20 text-rose-300 border border-rose-400"
                        : "bg-slate-800 text-slate-300 border border-transparent hover:border-cyan-400/40"
                    }`}
                    onClick={() => toggleInception("link")}
                    title="Click to analyze redirected hyperlink address"
                  >
                    {email.buttonText}
                  </div>
                  
                  {/* Floating Link HUD */}
                  <div className="mt-2 text-[10px] font-mono text-slate-500 max-w-full truncate">
                    Redirect Target: <span className={selectedInceptions.includes("link") ? "text-rose-400 font-bold" : "text-slate-400"}>{email.linkUrl}</span>
                  </div>
                </div>

                {/* Attachments panel */}
                {email.attachment && (
                  <div className="pt-4 border-t border-slate-800/60">
                    <div className="text-xs text-slate-500 mb-2">Attached Secure Payloads (1 file):</div>
                    <div
                      id="simulator-attachment-box"
                      className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border cursor-help select-none transition-colors ${
                        selectedInceptions.includes("attachment")
                          ? "bg-rose-500/10 text-rose-300 border-rose-500/30"
                          : "bg-slate-900 text-slate-300 border-slate-800 hover:border-cyan-400/30"
                      }`}
                      onClick={() => toggleInception("attachment")}
                      title="Click to scan attachment metadata"
                    >
                      <FileText className="w-4 h-4 text-slate-400" />
                      <span className="text-xs font-mono font-bold">{email.attachment}</span>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Scanning console panel */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-[#020713]/40 p-4 rounded-xl border border-cyber-border/20 mb-8">
              <p className="text-xs text-slate-400 text-center sm:text-left max-w-md">
                Click elements inside the mail wrapper (Sender domain, action link, or attachment block) to audit headers. Or trigger our VIGILIS scanner for diagnostic reports.
              </p>
              
              <button
                id="simulator-analyze-btn"
                onClick={handleAnalyzeEmail}
                onMouseEnter={handleHover}
                disabled={isScanning || analyzed}
                className="w-full sm:w-auto px-6 py-3.5 bg-slate-900 border border-cyber-border hover:border-cyan-400 text-cyan-400 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                {isScanning ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
                    <span>Analyzing Header Permutations...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>{analyzed ? "Scan Diagnostic Complete" : "Analyze Email Signature"}</span>
                  </>
                )}
              </button>
            </div>

            {/* Diagnostic reports dashboard */}
            {analyzed && (
              <div className="space-y-6 border border-cyber-border/30 bg-[#001f3f]/10 p-5 rounded-2xl animate-fadeIn mb-8">
                <div className="flex items-center justify-between pb-3 border-b border-cyber-border/20">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold text-xs">
                    <AlertOctagon className="w-4 h-4" />
                    <span>DIAGNOSTIC REPORT</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">THREAT SCORE:</span>
                    <span className={`text-base font-mono font-extrabold ml-2 ${email.threatScore > 50 ? "text-rose-400" : "text-emerald-400"}`}>
                      {email.threatScore}%
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-200 mb-2">Suspicious Cyber Indicators:</h4>
                  <ul className="space-y-2">
                    {email.indicators.map((ind, idx) => (
                      <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${email.isPhishing ? "bg-rose-400" : "bg-emerald-400"}`} />
                        <span>{ind}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Action Decision Form */}
            <div className="flex flex-col items-center justify-center py-6 border-t border-cyber-border/20">
              <h3 className="text-sm font-heading font-extrabold text-slate-200 mb-4 uppercase tracking-wider">
                Investigator Verdict: Is this email Safe or Phishing?
              </h3>
              
              <div className="flex gap-4 w-full max-w-sm">
                <button
                  id="verdict-safe-btn"
                  onClick={() => handleDecision(false)}
                  onMouseEnter={handleHover}
                  className={`flex-1 py-3 px-4 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    userDecision === false
                      ? "bg-emerald-500 text-[#0a1128] shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                      : "bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/20"
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Mark Safe</span>
                </button>
                <button
                  id="verdict-phishing-btn"
                  onClick={() => handleDecision(true)}
                  onMouseEnter={handleHover}
                  className={`flex-1 py-3 px-4 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    userDecision === true
                      ? "bg-rose-500 text-[#0a1128] shadow-[0_0_15px_rgba(244,63,94,0.3)]"
                      : "bg-slate-900 hover:bg-slate-800 text-rose-400 border border-rose-500/20"
                  }`}
                >
                  <ShieldAlert className="w-4 h-4" />
                  <span>Mark Phishing</span>
                </button>
              </div>

              {/* Feedback Explanation Block */}
              {showExplanation && (
                <div className="mt-6 w-full p-4 rounded-xl border bg-slate-900/60 animate-fadeIn text-center sm:text-left">
                  <div className={`text-xs font-mono font-bold uppercase tracking-wider mb-2 ${
                    isDecisionCorrect ? "text-emerald-400" : "text-rose-400"
                  }`}>
                    {isDecisionCorrect ? "✓ EXCELLENT DECISION! CORRECT VERDICT" : "✗ INCORRECT DETECTIVE JUDGMENT"}
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    {email.explanation}
                  </p>
                </div>
              )}
            </div>

          </div>

          {/* Section 2: Phishing Awareness Quiz */}
          <div className="bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-cyber-border/40 mb-6">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5.5 h-5.5 text-cyber-accent" />
                <h2 className="text-lg font-heading font-bold text-slate-100">Awareness Assessment Quiz</h2>
              </div>
              <span className="text-[10px] font-mono bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 px-2.5 py-1 rounded-full">
                SECTION 2 OF Phishing Detective
              </span>
            </div>

            {!quizStarted ? (
              <div className="text-center py-8">
                <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-md mx-auto">
                  Think you can spot scams consistently? Test your comprehension of Spear Phishing, Typosquatting, and SSL indicators with a 5-question awareness sweep.
                </p>
                <button
                  id="phishing-quiz-start-btn"
                  onClick={handleStartQuiz}
                  onMouseEnter={handleHover}
                  className="px-6 py-3.5 bg-gradient-to-r from-cyber-accent to-cyber-accent-secondary text-[#0a1128] font-bold rounded-xl text-xs hover:shadow-[0_0_15px_var(--color-glow)] transition-all flex items-center justify-center gap-2 mx-auto cursor-pointer"
                >
                  <span>Start Phishing Awareness Quiz</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : quizCompleted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-cyan-950 border border-cyan-400 rounded-full flex items-center justify-center text-cyan-400 mx-auto mb-2 text-xl font-mono font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                  {quizScore}/5
                </div>
                <h3 className="text-lg font-heading font-extrabold text-slate-100">Assessment Finished!</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  {quizScore >= 3 
                    ? "Great work! You have successfully proven you have Phishing hunt safety skills."
                    : "Review the phishing indicators and try again to improve your score!"}
                </p>
                <div className="flex gap-3 justify-center pt-2">
                  <button
                    id="phishing-quiz-restart-btn"
                    onClick={handleStartQuiz}
                    onMouseEnter={handleHover}
                    className="px-5 py-3 bg-slate-900 hover:bg-slate-800 border border-cyber-border text-xs rounded-xl text-slate-300 font-semibold cursor-pointer"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* HUD: Progress & Timer */}
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-slate-400">QUESTION {currentQ + 1} OF {PHISHING_QUIZ_QUESTIONS.length}</span>
                  <div className="flex items-center gap-1.5 text-cyan-400">
                    <Clock className="w-4 h-4 animate-pulse" />
                    <span>00:{timer < 10 ? `0${timer}` : timer}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-800/40 h-1.5 rounded-full overflow-hidden relative">
                  <div
                    className="bg-cyber-accent h-full transition-all duration-300"
                    style={{ width: `${((currentQ + 1) / PHISHING_QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>

                {/* Question */}
                <h3 className="text-slate-100 font-bold font-heading text-sm sm:text-base leading-snug">
                  {PHISHING_QUIZ_QUESTIONS[currentQ].question}
                </h3>

                {/* Option list */}
                <div className="space-y-3">
                  {PHISHING_QUIZ_QUESTIONS[currentQ].options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrectOpt = PHISHING_QUIZ_QUESTIONS[currentQ].answer === idx;
                    
                    let bgStyle = "bg-[#020713]/30 border-slate-800 text-slate-300 hover:border-cyan-500/40";
                    if (answered) {
                      if (isCorrectOpt) {
                        bgStyle = "bg-emerald-950/20 border-emerald-500 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.1)]";
                      } else if (isSelected) {
                        bgStyle = "bg-rose-950/20 border-rose-500 text-rose-300";
                      } else {
                        bgStyle = "bg-slate-950/20 border-slate-900 opacity-50 text-slate-500";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        id={`phishing-quiz-opt-${idx}`}
                        disabled={answered}
                        onClick={() => handleQuizAnswer(idx)}
                        onMouseEnter={handleHover}
                        className={`w-full text-left p-4 rounded-xl border text-xs font-semibold leading-relaxed transition-all cursor-pointer ${bgStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation on answer */}
                {answered && (
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-cyber-border/20 animate-fadeIn">
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      <strong>Check Context:</strong> {PHISHING_QUIZ_QUESTIONS[currentQ].explanation}
                    </p>
                    
                    <button
                      id="phishing-quiz-next-btn"
                      onClick={handleNextQuestion}
                      onMouseEnter={handleHover}
                      className="mt-4 px-4 py-2 bg-gradient-to-r from-cyber-accent to-cyber-accent-secondary text-[#0a1128] font-bold rounded-lg text-xs hover:shadow-[0_0_10px_var(--color-glow)] transition-all ml-auto block cursor-pointer"
                    >
                      {currentQ < PHISHING_QUIZ_QUESTIONS.length - 1 ? "Next Question" : "Complete Assessment"}
                    </button>
                  </div>
                )}

              </div>
            )}

          </div>

        </div>

        {/* RIGHT COLUMN: GUIDELINES (4 COLS) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Preventative Checklist */}
          <div className="bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-5 sm:p-6">
            <h3 className="text-slate-100 font-heading font-bold text-xs uppercase tracking-wider mb-4 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-cyber-accent" />
              <span>Phishing Prevention Rules</span>
            </h3>
            <ul className="space-y-4">
              {[
                {
                  title: "Verify Senders Details",
                  desc: "Look closely at the email domains. Typosquatters use letters like '0' for 'o' or change '.com' to '.support-web.com'."
                },
                {
                  title: "Inspect Hyperlinks",
                  desc: "Hover over clickable buttons before pressing them to inspect the physical URL redirect location."
                },
                {
                  title: "Avoid Executable Payloads",
                  desc: "Never run double extensions (e.g. '.pdf.exe', '.docx.bat') containing computer scripting."
                },
                {
                  title: "Keep Keys Private",
                  desc: "No legitimate service of repute will request your private master passwords via direct chat, email, or surveys."
                }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-accent shrink-0 mt-2" />
                  <div>
                    <h4 className="text-slate-200 font-bold text-xs">{item.title}</h4>
                    <p className="text-slate-400 text-[11px] leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Engineering Corner */}
          <div className="bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-5 sm:p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-accent-secondary/5 rounded-full blur-[45px] -z-10" />
            
            <h3 className="text-slate-100 font-heading font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <Globe className="w-4.5 h-4.5 text-cyber-accent-secondary" />
              <span>Social Engineering</span>
            </h3>
            
            <p className="text-slate-300 text-xs leading-relaxed mb-4">
              Phishing relies on human manipulation or "social engineering" rather than purely breaking computer firewalls.
            </p>

            <div className="bg-[#020713]/40 p-3 rounded-xl border border-slate-800/40 text-[11px] text-slate-400 leading-relaxed">
              By triggering immediate panic (such as fear of losing account access or legal delivery fines), attackers bypass logical analysis. Taking a deep breath and checking parameters is your best line of defense.
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
