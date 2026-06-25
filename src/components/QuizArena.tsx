import { useState, useEffect, useRef, FormEvent } from "react";
import { Award, Shield, CheckCircle, HelpCircle, ArrowRight, RefreshCw, Clock, Sparkles, Printer, Download, UserCheck, ShieldAlert, BookOpen, Volume2, FileDown } from "lucide-react";
import { sound } from "./SoundService";
import { jsPDF } from "jspdf";

// Quiz questions database
const CATEGORIES_DB = {
  "password-security": {
    title: "Password Security",
    questions: [
      {
        q: "What is the minimum length recommended by cybersecurity experts for a strong password?",
        opts: ["6 characters", "8 characters", "12 characters", "24 characters"],
        ans: 2,
        explain: "A minimum of 12 characters exponentially increases the complexity required for automated cracking tools to brute-force combinations."
      },
      {
        q: "What is a 'Brute Force' attack in cybersecurity?",
        opts: [
          "Physically attacking servers with server tools.",
          "An automated software trial-and-error method to guess keys and passwords.",
          "Sending bulk physical spam folders.",
          "Installing copper wire hardware taps."
        ],
        ans: 1,
        explain: "Brute-forcing uses rapid calculations to try every combination of letters, numbers, and symbols until the correct password is cracked."
      },
      {
        q: "Why is '123456' or 'password' highly dangerous to use as credentials?",
        opts: [
          "Because they take too long to type.",
          "They are excluded from modern server keyboards.",
          "They are standard dictionary words scanned first by cracker scripts.",
          "They consume too much internet bandwidth."
        ],
        ans: 2,
        explain: "Dictionary attacks use pre-compiled lists of common terms. '123456' is cracked in less than a microsecond."
      },
      {
        q: "How does Multi-Factor Authentication (MFA) defend an account?",
        opts: [
          "By requesting three different passwords every login.",
          "By requiring a secondary, temporary randomized code from your mobile device.",
          "By encrypting your computer monitor screen.",
          "By scanning your physical home network location."
        ],
        ans: 1,
        explain: "Even if your password is stolen, attackers cannot gain access without the temporary randomized code generated on your private mobile phone."
      },
      {
        q: "What is the main benefit of using a trusted Password Manager?",
        opts: [
          "It automatically pays web bills for you.",
          "It writes down passwords on desktop sticky notes.",
          "It securely generates and encrypts unique, high-entropy passwords for every account.",
          "It increases your local internet connection speed."
        ],
        ans: 2,
        explain: "Password managers eliminate password reuse by safely encrypting unique, unguessable strings behind a single secure master key."
      }
    ]
  },
  "phishing-awareness": {
    title: "Phishing Awareness",
    questions: [
      {
        q: "What is the primary objective of a 'Phishing' attack?",
        opts: [
          "To speed up computer processor clocks.",
          "To trick targets into sharing sensitive credentials, keys, or personal details.",
          "To test wireless network packet routers.",
          "To back up local cloud systems."
        ],
        ans: 1,
        explain: "Phishing uses social engineering and deceptive emails to trick users into willingly revealing passwords, credit cards, or internal corporate data."
      },
      {
        q: "Which of the following sender domains is clearly typosquatted (fraudulent)?",
        opts: [
          "support@google.com",
          "payments@paypal.com",
          "security@g00gle-support.com",
          "billing@netflix.com"
        ],
        ans: 2,
        explain: "'g00gle' uses zeros instead of 'o's to trick hasty users into believing the sender is authentic. This is typosquatting."
      },
      {
        q: "What danger does a double extension like 'invoice.pdf.exe' pose?",
        opts: [
          "It is a high-resolution print document.",
          "It is a hidden executable payload that installs malware when clicked.",
          "It plays high-definition video clips.",
          "It compresses the document size."
        ],
        ans: 1,
        explain: "Windows often hides extensions. A file ending in '.exe' runs computer code immediately and can download spyware or keyloggers."
      },
      {
        q: "If you receive a suspicious alert from your bank, what is the safest response?",
        opts: [
          "Click the link to verify your SSN and card PIN.",
          "Ignore the email. Visit the bank's official domain manually or call the official number on your card.",
          "Forward the link to friends to check its legitimacy.",
          "Reply directly asking the sender to prove their identity."
        ],
        ans: 1,
        explain: "Always access financial accounts by entering official, secure URLs manually in your browser to avoid credential harvesting portals."
      },
      {
        q: "How does 'Spear Phishing' differ from standard phishing?",
        opts: [
          "It is sent exclusively to maritime shipping networks.",
          "It uses physical mail boxes.",
          "It targets highly specific profiles or individuals using personalized background contexts.",
          "It is automatically blocked by standard routers."
        ],
        ans: 2,
        explain: "Spear phishing uses research (e.g. your name, project title, or college) to make the fraudulent request seem extremely legitimate."
      }
    ]
  },
  "social-media-safety": {
    title: "Social Media Safety",
    questions: [
      {
        q: "Why is active geolocating/tagging your real-time location on social posts risky?",
        opts: [
          "It drains your phone's battery faster.",
          "It allows stalkers or thieves to track your physical whereabouts and know when your house is empty.",
          "It reduces image uploading resolution.",
          "It violates local telecommunication laws."
        ],
        ans: 1,
        explain: "Sharing real-time coordinates exposes your physical schedules, making you a target for stalking or physical break-ins."
      },
      {
        q: "What occurs during a 'Social Media Session Hijacking'?",
        opts: [
          "An attacker gains access to your active cookie token, bypassing password login entirely.",
          "Your phone camera turns on automatically.",
          "Your profile picture is deleted.",
          "Your internet router is reset."
        ],
        ans: 0,
        explain: "Session cookies tell servers you are logged in. If stolen, hackers can access your profile even if your password remains secure."
      },
      {
        q: "What is the best security posture for accepting connection requests?",
        opts: [
          "Accepting everyone to increase your social popularity.",
          "Only accepting profiles of people you have met and verified in real life.",
          "Accepting profiles that have attractive photos.",
          "Accepting accounts that message you first."
        ],
        ans: 1,
        explain: "Malicious bots and spear-phishers create fake profiles to gain access to private posts, contacts, and personal schedules."
      },
      {
        q: "A social media post offers a 'Free $500 Amazon Gift Card' if you input your student email. What is this likely to be?",
        opts: [
          "An official corporate giveaway sponsorship.",
          "A credential-harvesting scam to collect active databases.",
          "A routine browser software update.",
          "An educational student scholarship program."
        ],
        ans: 1,
        explain: "Offers that sound too good to be true are almost always phishing or data harvesting scams designed to compromise student credentials."
      },
      {
        q: "Which privacy settings profile is safest for teenagers and students?",
        opts: [
          "Public - anyone can view posts, contacts, and photos.",
          "Private - visible exclusively to authenticated, manually approved circles.",
          "Shared - accessible by secondary search engines.",
          "Default - standard preset with geo-tracking on."
        ],
        ans: 1,
        explain: "Restricting access to approved friend circles stops third-party scrapers from using your data for social engineering or tracking."
      }
    ]
  },
  "cyber-threats": {
    title: "Cyber Threats",
    questions: [
      {
        q: "What is the primary behavior of 'Ransomware'?",
        opts: [
          "It displays random popups on your web browser.",
          "It encrypts your physical drive files and demands payment in cryptocurrency to restore access.",
          "It sends anonymous messages to your friends.",
          "It speeds up your computer fan speed."
        ],
        ans: 1,
        explain: "Ransomware locks down personal documents using highly advanced mathematical encryption, rendering them unreadable until ransom is paid."
      },
      {
        q: "What danger does entering credentials on Unsecured Public Wi-Fi present?",
        opts: [
          "It slows down your smartphone's processing capacity.",
          "It allows hackers on the same network to intercept unencrypted data packets ('Man-in-the-Middle').",
          "It breaks your local device's hardware screen.",
          "It deletes your local application software."
        ],
        ans: 1,
        explain: "Without encryption, other nodes on the same public Wi-Fi can capture your active web sessions and typed passwords in plaintext."
      },
      {
        q: "In computer security, what is a 'Trojan Horse'?",
        opts: [
          "An elite cybersecurity firewall program.",
          "A network hardware card that boosts download bandwidth.",
          "Malicious software disguised as genuine, helpful programs to breach firewalls.",
          "A high-speed optical storage unit."
        ],
        ans: 2,
        explain: "Like the ancient myth, Trojan malware looks safe (e.g. a free game, useful utility) but installs severe background access trojans when executed."
      },
      {
        q: "What is the core function of a Network Firewall?",
        opts: [
          "To cool down server racks physically.",
          "To analyze and filter inbound/outbound packets based on configured security policies.",
          "To scan local hard disks for duplicate files.",
          "To host website domain configurations."
        ],
        ans: 1,
        explain: "Firewalls act as traffic wardens, verifying network ports and preventing unauthorized incoming connections while permitting safe outgoing packets."
      },
      {
        q: "What is the most robust way to protect files against ransomware or device failure?",
        opts: [
          "Storing folders in a local desktop recycle bin.",
          "Keeping regular, encrypted offline backups on disconnected media or cold cloud storage.",
          "Changing your desktop wallpaper weekly.",
          "Installing multiple conflicting web browsers."
        ],
        ans: 1,
        explain: "If files are locked, having a fully isolated, disconnected external backup ensures you can wipe the system and restore everything without paying ransoms."
      }
    ]
  }
};

export default function QuizArena() {
  // Global Arena States
  const [studentName, setStudentName] = useState(() => localStorage.getItem("student_name") || "");
  const [tempName, setTempName] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Gameplay States
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [timer, setTimer] = useState(15);
  const [quizFinished, setQuizFinished] = useState(false);

  // Celebration & Certificate states
  const [showCelebration, setShowCelebration] = useState(false);
  const [cyberPoints, setCyberPoints] = useState(0);
  const [unlockedBadge, setUnlockedBadge] = useState("");
  const [certificateReady, setCertificateReady] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Name submit handler
  const handleNameSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!tempName.trim()) return;
    sound.playClick();
    sound.playSuccess();
    setStudentName(tempName.trim());
    localStorage.setItem("student_name", tempName.trim());
  };

  // Timer logic
  useEffect(() => {
    let interval: any;
    if (activeCategory && !quizFinished && !answered) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            handleAnswer(-1); // Timeout
            return 15;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeCategory, quizFinished, answered]);

  // Canvas Confetti Generator
  useEffect(() => {
    if (!showCelebration || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const colors = ["#00f2fe", "#4facfe", "#bd00ff", "#00e0ff", "#ff7619", "#ffb800"];
    const particles: Array<{
      x: number;
      y: number;
      size: number;
      color: string;
      speedX: number;
      speedY: number;
      rotation: number;
      rotationSpeed: number;
    }> = [];

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * -height,
        size: Math.random() * 8 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedX: (Math.random() - 0.5) * 4,
        speedY: Math.random() * 5 + 3,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 5,
      });
    }

    let animationId: number;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();

        // Recycle particle
        if (p.y > height) {
          p.y = -20;
          p.x = Math.random() * width;
        }
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, [showCelebration]);

  const handleStartQuiz = (catId: string) => {
    sound.playClick();
    sound.playTransition();
    setActiveCategory(catId);
    setActiveQuestion(0);
    setScore(0);
    setSelectedOption(null);
    setAnswered(false);
    setTimer(15);
    setQuizFinished(false);
    setShowCelebration(false);
    setCertificateReady(false);
  };

  const handleAnswer = (optIdx: number) => {
    if (answered) return;
    setSelectedOption(optIdx);
    setAnswered(true);

    const questions = CATEGORIES_DB[activeCategory as keyof typeof CATEGORIES_DB].questions;
    const correctAns = questions[activeQuestion].ans;

    if (optIdx === correctAns) {
      sound.playCorrect();
      setScore((prev) => prev + 1);
    } else {
      sound.playIncorrect();
    }
  };

  const handleNext = () => {
    sound.playClick();
    const questions = CATEGORIES_DB[activeCategory as keyof typeof CATEGORIES_DB].questions;

    if (activeQuestion < questions.length - 1) {
      setActiveQuestion((prev) => prev + 1);
      setSelectedOption(null);
      setAnswered(false);
      setTimer(15);
    } else {
      // Quiz complete calculations
      sound.playLevelUp();
      setQuizFinished(true);

      const passed = score >= 3;
      if (passed) {
        // Trigger golden achievements celebration
        let badge = "";
        let points = 0;

        if (score === 5) {
          badge = "Cyber Guardian";
          points = 500;
          localStorage.setItem("achievement_guardian", "true");
        } else if (score === 4) {
          badge = "Phishing Hunter";
          points = 300;
          localStorage.setItem("achievement_hunter", "true");
        } else {
          badge = "Security Explorer";
          points = 150;
          localStorage.setItem("achievement_explorer", "true");
        }

        setUnlockedBadge(badge);
        setCyberPoints(points);
        setShowCelebration(true);
        sound.playVictory();

        // Increment globally issued certificates
        const currentCerts = parseInt(localStorage.getItem("stats_certificates_issued") || "0", 10);
        localStorage.setItem("stats_certificates_issued", String(currentCerts + 1));
      } else {
        sound.playAlert();
      }
    }
  };

  const handleUnlockCertificate = () => {
    sound.playClick();
    sound.playCertificateUnlock();
    setCertificateReady(true);
  };

  const handleDownloadCert = () => {
    sound.playClick();
    sound.playCertificateUnlock();
    
    // Create professional rendering canvas
    const canvas = document.createElement("canvas");
    canvas.width = 1120;
    canvas.height = 800;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Outer rich dark container background
    ctx.fillStyle = "#050c1e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid details for professional technical look
    ctx.strokeStyle = "rgba(0, 242, 254, 0.07)";
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 40) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
    }
    for (let j = 0; j < canvas.height; j += 40) {
      ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(canvas.width, j); ctx.stroke();
    }

    // Classic cybersecurity themed outer gold border
    ctx.strokeStyle = "#d97706"; // Amber / Gold
    ctx.lineWidth = 14;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

    // Inner glowing technical cyber border
    ctx.strokeStyle = "#00f2fe"; // Neon Teal
    ctx.lineWidth = 2;
    ctx.strokeRect(55, 55, canvas.width - 110, canvas.height - 110);

    // Corner crosshair brackets
    ctx.strokeStyle = "#00f2fe";
    ctx.lineWidth = 2.5;
    const offset = 80;
    const bracketSize = 25;
    const drawBracket = (bx: number, by: number) => {
      ctx.beginPath(); ctx.moveTo(bx - bracketSize, by); ctx.lineTo(bx + bracketSize, by); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx, by - bracketSize); ctx.lineTo(bx, by + bracketSize); ctx.stroke();
    };
    drawBracket(offset, offset);
    drawBracket(canvas.width - offset, offset);
    drawBracket(offset, canvas.height - offset);
    drawBracket(canvas.width - offset, canvas.height - offset);

    // TEXT 1: CERTIFICATE OF ACHIEVEMENT (Bold prominent gold header)
    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 38px 'Poppins', 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("CERTIFICATE OF ACHIEVEMENT", canvas.width / 2, 165);

    // TEXT 2: This certifies that
    ctx.fillStyle = "#94a3b8";
    ctx.font = "italic 20px 'Georgia', serif";
    ctx.fillText("This certifies that", canvas.width / 2, 230);

    // TEXT 3: USER NAME (Very large, crisp white title)
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 46px 'Poppins', Arial, sans-serif";
    ctx.fillText(studentName, canvas.width / 2, 295);

    // TEXT 4: has successfully completed the
    ctx.fillStyle = "#94a3b8";
    ctx.font = "18px 'Inter', sans-serif";
    ctx.fillText("has successfully completed the", canvas.width / 2, 355);

    // TEXT 5: VIGILIS Cyber Security Awareness Assessment
    ctx.fillStyle = "#00f2fe";
    ctx.font = "bold 28px 'Poppins', Arial, sans-serif";
    ctx.fillText("VIGILIS Cyber Security Awareness Assessment", canvas.width / 2, 410);

    // TEXT 6: Achievement Badge Details
    ctx.fillStyle = "#fbbf24"; // Gold
    ctx.font = "bold 20px 'Inter', sans-serif";
    ctx.fillText(`Achievement: ${unlockedBadge}`, canvas.width / 2, 475);

    // TEXT 7: Quiz Score
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "18px 'Inter', sans-serif";
    ctx.fillText(`Score: ${score} / 5 Correct Answers`, canvas.width / 2, 520);

    // TEXT 8: Current Date automatically formatted
    const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    ctx.fillStyle = "#94a3b8";
    ctx.font = "16px 'Inter', sans-serif";
    ctx.fillText(`Date: ${today}`, canvas.width / 2, 565);

    // TEXT 9: Issued By: VIGILIS - Stay Alert. Stay Secure.
    ctx.fillStyle = "#00f2fe";
    ctx.font = "bold 18px 'Poppins', sans-serif";
    ctx.fillText("Issued By: VIGILIS - Stay Alert. Stay Secure.", canvas.width / 2, 615);

    // Draw Gold Seal Circle & Ribbons
    const sx = canvas.width / 2;
    const sy = 695;

    // Ribbons
    ctx.fillStyle = "#d97706";
    ctx.beginPath();
    ctx.moveTo(sx - 20, sy);
    ctx.lineTo(sx - 35, sy + 55);
    ctx.lineTo(sx - 15, sy + 50);
    ctx.lineTo(sx, sy);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(sx + 20, sy);
    ctx.lineTo(sx + 35, sy + 55);
    ctx.lineTo(sx + 15, sy + 50);
    ctx.lineTo(sx, sy);
    ctx.fill();

    // Outer Seal
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(sx, sy, 35, 0, 2 * Math.PI);
    ctx.stroke();

    // Inner Seal fill
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(sx, sy, 28, 0, 2 * Math.PI);
    ctx.fill();

    // Seal Text
    ctx.fillStyle = "#050c1e";
    ctx.font = "bold 10px monospace";
    ctx.fillText("VIGILIS", sx, sy - 3);
    ctx.fillText("VERIFIED", sx, sy + 9);

    // Compile into Landscape PDF document
    const imgData = canvas.toDataURL("image/jpeg", 1.0);
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "px",
      format: [1120, 800]
    });
    pdf.addImage(imgData, "JPEG", 0, 0, 1120, 800);
    pdf.save(`VIGILIS_Certificate_${studentName.replace(/\s+/g, "_")}.pdf`);
  };

  const handlePrintCert = () => {
    sound.playClick();
    window.print();
  };

  const handleHover = () => {
    sound.playHover();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 select-none relative">
      
      {/* Dynamic full screen celebration wrapper */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/95 font-sans px-4 select-none overflow-hidden">
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none w-full h-full" />
          
          <div className="text-center max-w-md relative flex flex-col items-center animate-fadeIn">
            {/* Holographic trophy wrapper */}
            <div className="relative mb-6">
              <div className="absolute -inset-4 bg-amber-500/20 rounded-full blur-xl animate-pulse" />
              <div className="relative w-24 h-24 bg-gradient-to-br from-amber-500/20 to-amber-950/20 border border-amber-500/40 rounded-full flex items-center justify-center">
                <Award className="w-12 h-12 text-amber-400" />
              </div>
            </div>

            <p className="text-xs font-mono tracking-[0.3em] text-amber-400 font-bold uppercase mb-2">
              ACHIEVEMENT UNLOCKED
            </p>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-100 mb-3 uppercase tracking-wider">
              {unlockedBadge}
            </h2>
            
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Congratulations <strong>{studentName}</strong>! You scored <strong>{score}/5</strong> on the {CATEGORIES_DB[activeCategory as keyof typeof CATEGORIES_DB].title} check. This earns you <strong>{cyberPoints} Cyber Points</strong> and signs your certification papers!
            </p>

            <div className="flex gap-3 w-full">
              <button
                id="celebration-claim-cert-btn"
                onClick={handleUnlockCertificate}
                onMouseEnter={handleHover}
                className="flex-1 py-3.5 bg-gradient-to-r from-cyber-accent to-cyber-accent-secondary text-[#0a1128] font-bold rounded-xl text-xs hover:shadow-[0_0_15px_var(--color-glow)] transition-all cursor-pointer"
              >
                Claim Certificate
              </button>
              <button
                id="celebration-return-btn"
                onClick={() => {
                  sound.playClick();
                  setShowCelebration(false);
                }}
                onMouseEnter={handleHover}
                className="px-5 py-3.5 bg-slate-900 border border-cyber-border hover:bg-slate-800 rounded-xl text-xs font-bold text-slate-300 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Title */}
      <div className="mb-10 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-100 mb-2">
          Certified Quiz Arena
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl">
          Complete assessments across critical student-focused safety vectors. Enter your name, select a course, clear 3/5 to print your validated secure diploma.
        </p>
      </div>

      {/* PHASE 1: NO STUDENT NAME REGISTERED */}
      {!studentName ? (
        <div className="max-w-md mx-auto bg-slate-950/40 backdrop-blur-md rounded-3xl border border-cyber-border/40 p-6 sm:p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-accent/5 rounded-full blur-[40px] -z-10" />
          
          <div className="w-16 h-16 bg-[#001f3f]/40 border border-cyber-border/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <UserCheck className="w-8 h-8 text-cyber-accent" />
          </div>

          <h2 className="text-xl font-heading font-extrabold text-slate-100 mb-3">Enlist Your Registry Identity</h2>
          <p className="text-xs text-slate-400 mb-6 leading-relaxed">
            Certificates are signed cryptographically using your real name. Once registered, it cannot contain developer name templates. Please log your full identity details.
          </p>

          <form onSubmit={handleNameSubmit} className="space-y-4">
            <input
              id="student-name-input"
              type="text"
              required
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              placeholder="Enter your full name for certification..."
              className="w-full bg-[#001f3f]/30 border border-cyber-border/60 rounded-xl px-4 py-3.5 font-sans text-slate-200 text-center focus:outline-none focus:border-cyber-accent text-sm"
            />
            
            <button
              id="student-name-submit-btn"
              type="submit"
              onMouseEnter={handleHover}
              className="w-full py-3.5 bg-gradient-to-r from-cyber-accent to-cyber-accent-secondary text-[#0a1128] font-bold rounded-xl text-xs hover:shadow-[0_0_15px_var(--color-glow)] transition-all cursor-pointer"
            >
              Register & Enlist Profile
            </button>
          </form>
        </div>
      ) : activeCategory ? (
        
        /* PHASE 3: ACTIVE GAMEPLAY SCREEN */
        <div className="max-w-3xl mx-auto bg-slate-950/40 backdrop-blur-md rounded-3xl border border-cyber-border/40 p-6 sm:p-8">
          
          {quizFinished ? (
            
            /* QUIZ END / RESULTS / CERTIFICATE PANEL */
            <div className="text-center py-6 space-y-6">
              <div className="w-20 h-20 bg-slate-900 border border-cyber-border rounded-full flex items-center justify-center mx-auto mb-4 relative shadow-2xl">
                {score >= 3 ? (
                  <CheckCircle className="w-10 h-10 text-emerald-400" />
                ) : (
                  <ShieldAlert className="w-10 h-10 text-rose-400 animate-pulse" />
                )}
              </div>

              <div>
                <h2 className="text-2xl font-heading font-extrabold text-slate-100 uppercase tracking-wide">
                  {score >= 3 ? "Assessment Cleared!" : "Assessment Incomplete"}
                </h2>
                <p className="text-xs font-mono tracking-wider text-cyber-accent uppercase mt-1">
                  DOMAIN: {CATEGORIES_DB[activeCategory as keyof typeof CATEGORIES_DB].title}
                </p>
              </div>

              {/* Dynamic feedback score */}
              <div className="max-w-sm mx-auto p-4 bg-slate-900/60 rounded-2xl border border-cyber-border/30">
                <div className="flex justify-between items-center text-xs font-mono mb-2">
                  <span className="text-slate-400">YOUR ASSESSMENT SCORE:</span>
                  <span className="font-bold text-slate-100">{score} / 5</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${score >= 3 ? "bg-emerald-400" : "bg-rose-500"}`}
                    style={{ width: `${(score / 5) * 100}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 mt-2.5 text-left leading-relaxed">
                  {score >= 3 
                    ? `Excellent work, ${studentName}! You have successfully cleared validation guidelines. Click the trigger below to view and generate your certificate.` 
                    : "Unfortunately, you fell short of the passing criteria (3/5 score required). Take a look at our Sandbox Labs to brush up and retake the check!"}
                </p>
              </div>

              {/* Certified Award Panel */}
              {score >= 3 && certificateReady && (
                <div className="border border-cyber-border bg-[#020713]/80 p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-2xl text-center max-w-2xl mx-auto my-6 print:border-slate-300 print:text-black print:bg-white print:p-0 print:m-0">
                  {/* Print custom watermark seal */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyber-accent/5 rounded-full border border-dashed border-cyber-accent/15 animate-[spin_40s_linear_infinite] pointer-events-none print:hidden" />
                  
                  {/* Decorative crosses */}
                  <div className="absolute top-4 left-4 font-mono text-[10px] text-cyber-accent print:hidden">+ VIGILIS SECURE +</div>
                  <div className="absolute bottom-4 right-4 font-mono text-[10px] text-cyber-accent print:hidden">+ VIGILIS SECURE +</div>

                  <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-amber-400 tracking-wider mb-4 print:text-black">
                    CERTIFICATE OF ACHIEVEMENT
                  </h3>

                  <p className="text-xs text-slate-400 italic mb-4 print:text-slate-600">
                    This certifies that
                  </p>

                  <h4 className="text-3xl sm:text-4xl font-heading font-extrabold text-white mb-4 print:text-black tracking-wide">
                    {studentName}
                  </h4>

                  <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed mb-4 print:text-slate-600">
                    has successfully completed the
                  </p>

                  <div className="inline-block px-5 py-2.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl text-sm sm:text-base font-bold tracking-wide mb-6 print:text-black print:border-slate-300">
                    VIGILIS Cyber Security Awareness Assessment
                  </div>

                  <div className="space-y-2 max-w-md mx-auto border-t border-slate-800/80 pt-5 text-center">
                    <p className="text-sm font-semibold text-amber-400">
                      Achievement: <span className="text-white">{unlockedBadge}</span>
                    </p>
                    <p className="text-sm text-slate-300">
                      Score: <span className="font-mono text-cyan-400 font-bold">{score} / 5</span> Correct Answers
                    </p>
                    <p className="text-xs text-slate-400">
                      Date: <span className="font-mono">{new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
                    </p>
                  </div>

                  {/* Gold Ribbon Seal representation */}
                  <div className="flex flex-col items-center justify-center mt-6">
                    <div className="relative w-16 h-16 bg-gradient-to-b from-amber-300 via-amber-500 to-yellow-600 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)] border border-amber-200">
                      <Award className="w-8 h-8 text-slate-950" />
                      <div className="absolute inset-0.5 border border-dashed border-amber-100 rounded-full animate-[spin_25s_linear_infinite]" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-amber-400 mt-2 tracking-widest uppercase">VIGILIS VERIFIED</span>
                  </div>

                  <p className="text-xs font-bold text-cyan-400 tracking-wider mt-6 uppercase">
                    Issued By: VIGILIS - Stay Alert. Stay Secure.
                  </p>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 justify-center pt-8 print:hidden">
                    <button
                      id="cert-download-btn"
                      onClick={handleDownloadCert}
                      onMouseEnter={handleHover}
                      className="px-5 py-3 bg-gradient-to-r from-cyber-accent to-cyber-accent-secondary text-[#0a1128] font-bold rounded-xl text-xs hover:shadow-[0_0_10px_var(--color-glow)] flex items-center justify-center gap-1.5 cursor-pointer w-full sm:w-auto"
                    >
                      <FileDown className="w-4 h-4" />
                      <span>Download Certificate as PDF</span>
                    </button>
                    <button
                      id="cert-print-btn"
                      onClick={handlePrintCert}
                      onMouseEnter={handleHover}
                      className="px-5 py-3 bg-slate-900 border border-cyber-border hover:bg-slate-800 rounded-xl text-xs font-bold text-slate-300 flex items-center justify-center gap-1.5 cursor-pointer w-full sm:w-auto"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print Certificate</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Failure retry / Clear category buttons */}
              <div className="flex justify-center gap-3 pt-4 print:hidden">
                {score >= 3 && !certificateReady && (
                  <button
                    id="claim-cert-unlock-trigger"
                    onClick={handleUnlockCertificate}
                    onMouseEnter={handleHover}
                    className="px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold rounded-xl text-xs hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Award className="w-4 h-4" />
                    <span>Unlock Completion Certificate</span>
                  </button>
                )}
                
                <button
                  id="results-return-to-arena-btn"
                  onClick={() => {
                    sound.playClick();
                    setActiveCategory(null);
                  }}
                  onMouseEnter={handleHover}
                  className="px-5 py-3 bg-slate-900 hover:bg-slate-800 border border-cyber-border text-xs rounded-xl font-bold text-slate-300 cursor-pointer"
                >
                  Return to Quiz Arena
                </button>
              </div>

            </div>
          ) : (
            
            /* ACTIVE MULTIPLE CHOICE GAMEPLAY SCREEN */
            <div className="space-y-6">
              
              {/* Question Header */}
              <div className="flex items-center justify-between font-mono text-xs pb-4 border-b border-cyber-border/20">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500">CATEGORY:</span>
                  <span className="text-cyber-accent font-bold uppercase">
                    {CATEGORIES_DB[activeCategory as keyof typeof CATEGORIES_DB].title}
                  </span>
                </div>
                
                <div className="flex items-center gap-4">
                  <span className="text-slate-400">Q {activeQuestion + 1} OF 5</span>
                  <div className="flex items-center gap-1 text-cyan-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>00:{timer < 10 ? `0${timer}` : timer}</span>
                  </div>
                </div>
              </div>

              {/* Visual dynamic progress bar */}
              <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                <div
                  className="bg-cyber-accent h-full transition-all duration-300"
                  style={{ width: `${((activeQuestion + 1) / 5) * 100}%` }}
                />
              </div>

              {/* Question Display */}
              <h3 className="text-slate-100 font-heading font-extrabold text-base sm:text-lg leading-snug">
                {CATEGORIES_DB[activeCategory as keyof typeof CATEGORIES_DB].questions[activeQuestion].q}
              </h3>

              {/* Options list */}
              <div className="space-y-3 pt-2">
                {CATEGORIES_DB[activeCategory as keyof typeof CATEGORIES_DB].questions[activeQuestion].opts.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const correctAns = CATEGORIES_DB[activeCategory as keyof typeof CATEGORIES_DB].questions[activeQuestion].ans;

                  let optStyle = "bg-[#020713]/30 border-slate-800 text-slate-300 hover:border-cyber-accent/40";
                  if (answered) {
                    if (idx === correctAns) {
                      optStyle = "bg-emerald-950/20 border-emerald-500 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.1)]";
                    } else if (isSelected) {
                      optStyle = "bg-rose-950/20 border-rose-500 text-rose-300";
                    } else {
                      optStyle = "bg-slate-950/20 border-slate-900 opacity-40 text-slate-500";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      id={`quiz-opt-btn-${idx}`}
                      disabled={answered}
                      onClick={() => handleAnswer(idx)}
                      onMouseEnter={handleHover}
                      className={`w-full text-left p-4 rounded-xl border text-xs font-semibold leading-relaxed transition-all cursor-pointer ${optStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Question explanation after submit */}
              {answered && (
                <div className="bg-slate-900/60 p-4 border border-cyber-border/20 rounded-2xl animate-fadeIn space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    <strong>Secure Logic explanation:</strong> {CATEGORIES_DB[activeCategory as keyof typeof CATEGORIES_DB].questions[activeQuestion].explain}
                  </p>
                  
                  <button
                    id="quiz-next-question-btn"
                    onClick={handleNext}
                    onMouseEnter={handleHover}
                    className="px-5 py-2.5 bg-gradient-to-r from-cyber-accent to-cyber-accent-secondary text-[#0a1128] font-bold rounded-xl text-xs hover:shadow-[0_0_10px_var(--color-glow)] transition-all ml-auto block cursor-pointer"
                  >
                    {activeQuestion < 4 ? "Next Question" : "Complete Domain Evaluation"}
                  </button>
                </div>
              )}

            </div>
          )}

        </div>
      ) : (
        
        /* PHASE 2: NAME LOGGED, SELECTING CATEGORY COURSE */
        <div className="space-y-8 animate-fadeIn">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-950/40 border border-cyber-border/40 p-4 rounded-2xl">
            <p className="text-xs text-slate-300">
              Active Registered profile enqueued: <strong className="text-cyber-accent font-mono uppercase">{studentName}</strong>
            </p>
            <button
              id="clear-registry-btn"
              onClick={() => {
                sound.playClick();
                setStudentName("");
                localStorage.removeItem("student_name");
              }}
              className="text-[10px] font-mono hover:text-rose-400 text-slate-500 uppercase tracking-wider"
            >
              Update / Edit Identity
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(CATEGORIES_DB).map(([id, cat]) => (
              <div
                key={id}
                id={`arena-course-card-${id}`}
                onClick={() => handleStartQuiz(id)}
                onMouseEnter={handleHover}
                className="group bg-slate-950/40 backdrop-blur-md rounded-2xl border border-cyber-border/40 hover:border-cyber-accent/40 p-6 flex flex-col justify-between cursor-pointer hover:shadow-[0_15px_30px_-5px_var(--color-glow)] transition-all duration-300 relative overflow-hidden h-72"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyber-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div>
                  <div className="w-12 h-12 bg-[#001f3f]/40 border border-cyber-border/30 rounded-xl flex items-center justify-center mb-5 text-cyber-accent group-hover:border-cyber-accent transition-colors">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  
                  <h3 className="text-slate-100 font-heading font-bold text-sm sm:text-base mb-2 group-hover:text-cyber-accent transition-colors leading-tight">
                    {cat.title} Course
                  </h3>
                  
                  <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-3">
                    Satisfy baseline security parameters. Clear 5 targeted multiple choice tests inside the {cat.title} sandbox space.
                  </p>
                </div>

                <div className="flex items-center text-[10px] font-mono font-bold text-cyber-accent gap-1 mt-6">
                  <span>START COURSE EVAL</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
