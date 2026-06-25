import { Shield, Award, Terminal, Calendar, MapPin, CheckCircle, Cpu, Mail, Linkedin, GraduationCap, Sparkles, User, BookOpen } from "lucide-react";
import { sound } from "./SoundService";

export default function AboutDeveloper() {
  const handleHover = () => {
    sound.playHover();
  };

  const handleLinkClick = () => {
    sound.playClick();
  };

  // Skill sets
  const technicalSkills = [
    { name: "Python", level: 85 },
    { name: "GitHub", level: 90 },
    { name: "Web Development", level: 88 },
    { name: "Cyber Security Fundamentals", level: 85 },
    { name: "AI Tools", level: 92 }
  ];

  const digitalSkills = [
    { name: "Digital Marketing", level: 90 },
    { name: "Social Media Marketing", level: 88 },
    { name: "Content Creation", level: 85 },
    { name: "Canva Design", level: 92 },
    { name: "SEO", level: 86 }
  ];

  const professionalSkills = [
    "Communication",
    "Teamwork",
    "Creativity",
    "Continuous Learning"
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 select-none relative">
      
      {/* Background Glow Backdrops */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-cyber-accent/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyber-accent-secondary/5 rounded-full blur-[100px] -z-10" />

      {/* Header section with futuristic design */}
      <div className="text-center mb-12 relative">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyber-accent/10 border border-cyber-accent/20 rounded-full text-xs font-mono text-cyber-accent uppercase tracking-widest mb-3 animate-pulse">
          <Terminal className="w-3.5 h-3.5" />
          <span>DEVELOPER PROFILE SYSTEM</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-100 mb-2">
          Sec-Ops Developer Center
        </h1>
        <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans leading-relaxed">
          Interactive developer identity card, certified internship records, and cybersecurity skill matrix deployment.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: IDENTITY CARD (5 COLS) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          <div
            id="developer-cyber-badge"
            onMouseEnter={handleHover}
            className="w-full bg-slate-950/60 backdrop-blur-md rounded-3xl border border-cyber-border/60 p-6 sm:p-8 relative overflow-hidden shadow-2xl group transition-all duration-300 hover:border-cyber-accent/40 hover:shadow-[0_20px_45px_rgba(0,242,254,0.15)]"
          >
            {/* Holographic scanning effect */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyber-accent to-transparent animate-[pan_3.5s_linear_infinite]" />
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-cyber-accent/5 pointer-events-none" />
            
            {/* Verified Header Label */}
            <div className="flex justify-between items-center mb-6 border-b border-cyber-border/30 pb-4">
              <span className="text-[10px] font-mono font-bold text-cyber-accent uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-cyber-accent rounded-full animate-ping" />
                VERIFIED STUDENT SCHOLAR
              </span>
              <span className="text-[9px] font-mono text-slate-500">SYS ID: MPV-2026</span>
            </div>

            {/* VIGILIS Animated Shield & Identity Module */}
            <div className="relative w-44 h-44 bg-gradient-to-br from-[#0c1630] to-[#040817] rounded-2xl border border-cyber-border/80 mx-auto mb-6 flex flex-col items-center justify-center overflow-hidden shadow-[0_0_25px_rgba(0,242,254,0.12)] group-hover:scale-105 transition-transform duration-300">
              <div className="absolute inset-0 border-2 border-dashed border-cyber-accent/15 rounded-full animate-spin-slow pointer-events-none" />
              <div className="absolute inset-4 border border-double border-cyber-accent-secondary/25 rounded-full animate-pulse pointer-events-none" />
              <div className="absolute inset-8 bg-cyber-accent/5 rounded-full blur-md" />
              
              <Shield className="w-16 h-16 text-cyber-accent drop-shadow-[0_0_15px_rgba(0,242,254,0.5)] animate-[bounce_4s_ease-in-out_infinite] z-10" />
              
              <div className="absolute bottom-3 text-[9px] font-mono text-cyber-accent uppercase tracking-widest font-bold z-10">
                SHIELD ENCRYPTED
              </div>
            </div>

            {/* Main Information */}
            <div className="text-center space-y-4">
              <div>
                <h2 className="text-2xl font-heading font-extrabold text-white tracking-wide">
                  Mahi Patel Vijaykumar
                </h2>
                <p className="text-xs font-mono text-amber-400 mt-1.5 font-bold uppercase tracking-wider">
                  Computer Engineering Student | Digital Marketer | AI Learner
                </p>
              </div>

              {/* Status and Education Parameters - Glassmorphism Inner Card */}
              <div className="bg-[#03091e]/80 backdrop-blur-md p-4 rounded-2xl border border-slate-800/80 text-left space-y-3 font-mono text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <GraduationCap className="w-4 h-4 text-cyber-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block uppercase text-[10px] tracking-wider">Education</span>
                    <span className="font-semibold text-slate-200">Diploma in Computer Engineering</span>
                    <span className="block text-slate-400 text-[11px] mt-0.5">Girls Polytechnic Government College, Surat</span>
                  </div>
                </div>
                
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block uppercase text-[10px] tracking-wider">Current Status</span>
                    <span className="font-semibold text-slate-200">3rd Year, 5th Semester</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block uppercase text-[10px] tracking-wider">Region</span>
                    <span className="font-semibold text-slate-200">Surat, Gujarat, India</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CONTACT ACTIONS PANEL: Clicking these runs audio cue & triggers navigation */}
          <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-6">
            <h3 className="text-slate-300 font-heading font-bold text-xs uppercase tracking-widest mb-4 font-mono">
              // SECURE CHANNELS
            </h3>
            
            <div className="flex flex-col gap-3">
              <a
                href="mailto:patelmahi1229@gmail.com"
                onClick={handleLinkClick}
                onMouseEnter={handleHover}
                className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-[#030d22] to-[#051433] hover:from-[#051433] hover:to-[#081e4b] border border-cyber-border/30 rounded-xl transition-all duration-300 hover:scale-[1.02] text-xs font-semibold text-slate-200 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyber-accent/10 border border-cyber-accent/20 flex items-center justify-center text-cyber-accent group-hover:bg-cyber-accent/20">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-slate-400 font-mono text-[9px] uppercase tracking-wider">Email Address</span>
                    <span className="text-slate-100 font-mono">patelmahi1229@gmail.com</span>
                  </div>
                </div>
                <Sparkles className="w-4 h-4 text-cyber-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>

              <a
                href="https://www.linkedin.com/in/mahi-patel-41bb7b371"
                target="_blank"
                rel="noreferrer"
                onClick={handleLinkClick}
                onMouseEnter={handleHover}
                className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-[#030d22] to-[#051433] hover:from-[#051433] hover:to-[#081e4b] border border-cyber-border/30 rounded-xl transition-all duration-300 hover:scale-[1.02] text-xs font-semibold text-slate-200 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0077b5]/10 border border-[#0077b5]/20 flex items-center justify-center text-[#0077b5] group-hover:bg-[#0077b5]/20">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-slate-400 font-mono text-[9px] uppercase tracking-wider">LinkedIn Network</span>
                    <span className="text-slate-100 font-mono">Mahi Patel</span>
                  </div>
                </div>
                <Sparkles className="w-4 h-4 text-[#0077b5] opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: PROFESSIONAL MATRIX & CERTIFICATIONS (7 COLS) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Professional Introduction */}
          <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-6 sm:p-8 relative">
            <h3 className="text-slate-100 font-heading font-extrabold text-sm uppercase tracking-wider mb-4 flex items-center gap-2 font-mono">
              <Terminal className="w-4.5 h-4.5 text-cyber-accent" />
              <span>&gt; _ PROFESSIONAL_BIO</span>
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed font-sans">
              I am Mahi Patel Vijaykumar, a Diploma in Computer Engineering student with interests in Cyber Security, Web Development, AI, and Digital Marketing. I enjoy creating practical technology solutions and continuously learning new digital skills through internships, certifications, and hands-on projects.
            </p>
          </div>

          {/* SKILLS MATRICES - Glassmorphic panels with progress trackers and custom badges */}
          <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-6 sm:p-8 space-y-6">
            <h3 className="text-slate-100 font-heading font-extrabold text-sm uppercase tracking-wider flex items-center gap-2 font-mono border-b border-slate-900 pb-3">
              <Cpu className="w-4.5 h-4.5 text-cyber-accent" />
              <span>&gt; _ SKILLS_DESTRUCT_MATRIX</span>
            </h3>

            {/* Technical Skills progress grids */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-bold text-cyber-accent uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-accent" />
                Technical Competence
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {technicalSkills.map((skill, idx) => (
                  <div key={idx} className="bg-[#03091e]/50 p-3.5 rounded-xl border border-slate-900 hover:border-cyber-accent/30 transition-all duration-300">
                    <div className="flex justify-between items-center mb-1.5 text-xs font-mono">
                      <span className="text-slate-300 font-bold">{skill.name}</span>
                      <span className="text-cyber-accent font-bold">{skill.level}%</span>
                    </div>
                    {/* Glowing progress line */}
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${skill.level}%` }}
                        className="bg-gradient-to-r from-cyber-accent to-cyber-accent-secondary h-full rounded-full transition-all duration-1000"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Digital Skills progress grids */}
            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Digital & Growth Marketing
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {digitalSkills.map((skill, idx) => (
                  <div key={idx} className="bg-[#03091e]/50 p-3.5 rounded-xl border border-slate-900 hover:border-amber-400/30 transition-all duration-300">
                    <div className="flex justify-between items-center mb-1.5 text-xs font-mono">
                      <span className="text-slate-300 font-bold">{skill.name}</span>
                      <span className="text-amber-400 font-bold">{skill.level}%</span>
                    </div>
                    {/* Amber glowing progress line */}
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${skill.level}%` }}
                        className="bg-gradient-to-r from-amber-400 to-amber-500 h-full rounded-full transition-all duration-1000"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Skills Staggered Badges */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                Professional Strengths
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {professionalSkills.map((pSkill, idx) => (
                  <div
                    key={idx}
                    onMouseEnter={handleHover}
                    className="px-4 py-2 bg-slate-900/80 hover:bg-slate-800/80 border border-slate-800 hover:border-cyber-accent/40 rounded-xl text-xs font-semibold text-slate-300 flex items-center gap-2 transition-all duration-300 hover:scale-[1.04]"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-cyber-accent" />
                    <span>{pSkill}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Certifications Timeline */}
          <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-cyber-border/40 p-6 sm:p-8">
            <h3 className="text-slate-100 font-heading font-extrabold text-sm uppercase tracking-wider mb-6 flex items-center gap-2 font-mono">
              <Award className="w-4.5 h-4.5 text-cyber-accent" />
              <span>&gt; _ CREDENTIAL_REGISTRY</span>
            </h3>

            <div className="relative border-l border-slate-800 pl-6 space-y-6">
              
              {/* Certification item 1 */}
              <div className="relative group/cert">
                <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 bg-[#03091e] rounded-full border-2 border-cyber-accent group-hover/cert:border-cyber-accent-secondary transition-colors" />
                <div className="flex justify-between items-start mb-1 flex-wrap gap-1">
                  <h4 className="text-slate-100 font-bold text-sm group-hover/cert:text-cyber-accent transition-colors">
                    IBM CSRBOX Cyber Security Internship
                  </h4>
                  <span className="text-[9px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 uppercase">
                    GTU Based
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed font-sans">
                  Active exploration of threat vector modeling, enterprise networking, identity controls, security logs, and risk auditing parameters.
                </p>
              </div>

              {/* Certification item 2 */}
              <div className="relative group/cert">
                <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 bg-[#03091e] rounded-full border-2 border-amber-400 group-hover/cert:border-amber-300 transition-colors" />
                <div className="flex justify-between items-start mb-1 flex-wrap gap-1">
                  <h4 className="text-slate-100 font-bold text-sm group-hover/cert:text-amber-400 transition-colors">
                    Advanced Digital Marketing Certification
                  </h4>
                  <span className="text-[9px] font-mono font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20 uppercase">
                    Satvbiz Academy
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed font-sans">
                  Specialized program targeting search engine optimization (SEO), growth metrics, strategic ad placement, and secure brand deployment.
                </p>
              </div>

              {/* Certification item 3 */}
              <div className="relative group/cert">
                <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 bg-[#03091e] rounded-full border-2 border-emerald-400" />
                <div className="flex justify-between items-start mb-1 flex-wrap gap-1">
                  <h4 className="text-slate-100 font-bold text-sm">
                    Digital Marketing Certification
                  </h4>
                  <span className="text-[9px] font-mono font-bold text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 uppercase">
                    Arihant
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed font-sans">
                  Explored search index parameters, data privacy configurations, social branding campaigns, and audience acquisition.
                </p>
              </div>

              {/* Certification item 4 */}
              <div className="relative group/cert">
                <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 bg-[#03091e] rounded-full border-2 border-purple-500" />
                <div className="flex justify-between items-start mb-1 flex-wrap gap-1">
                  <h4 className="text-slate-100 font-bold text-sm">
                    AI Learning Program
                  </h4>
                  <span className="text-[9px] font-mono font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20 uppercase">
                    AI Learning
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed font-sans">
                  Implementation of modern LLM prompts, secure neural network configurations, and automated model testing sandboxes.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
