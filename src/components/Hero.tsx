import { ArrowDown, Mail, Phone, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { IMAGES, RESUME_DATA } from "../constants";
import { useState } from "react";

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-brand-dark"
    >
      {/* Dynamic Cosmic Aurora Background elements */}
      <div className="absolute top-[15%] left-[20%] w-[450px] h-[450px] rounded-full bg-brand-cyan/10 blur-[120px] mix-blend-screen animate-aurora" />
      <div className="absolute bottom-[20%] right-[15%] w-[550px] h-[550px] rounded-full bg-brand-purple/10 blur-[150px] mix-blend-screen animate-aurora" style={{ animationDelay: "-5s" }} />
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(15,18,30,0.5),rgba(7,9,14,1))]" />

      {/* Grid line overlay for Linear layout style */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 z-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Headline & Premium Info */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Subtle Glow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xs font-semibold tracking-wider uppercase mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-cyan"></span>
            </span>
            Korea AI Contents LAB
          </motion.div>

          {/* Main Display Typography */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] select-none"
            id="hero-header-title"
          >
            27년 네트워크 기술과
            <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-indigo-300 to-brand-purple">
              실무 AI 콘텐트의 완벽한 융합
            </span>
          </motion.h1>

          {/* Intro Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg text-[#94a3b8] leading-relaxed max-w-2xl mb-8"
          >
            한국AI콘텐츠연구소는 유무선 통신 인프라 엔지니어링 27년 경력의 최형욱 소장과 함께합니다. 
            미래를 개척할 <b>차세대 5G/Open RAN 인프라 검증 기술</b>과 
            생산성을 비약적으로 발전시키는 <b>생성형 AI 워크플로우 실무 실전 교육</b>을 제공합니다.
          </motion.p>

          {/* Primary Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10"
            id="hero-actions"
          >
            <a
              href="#courses"
              className="px-6 py-3.5 bg-white text-brand-dark rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors duration-200 flex items-center gap-2 group shadow-[0_4px_20px_rgba(255,255,255,0.1)] hover:scale-[1.01]"
            >
              교육 과정 둘러보기
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href="#about"
              className="px-6 py-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 font-bold text-sm text-white transition-all duration-200 backdrop-blur-sm"
            >
              소장 약력 / 경력 상세
            </a>
          </motion.div>

          {/* Tech Spec Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 border-t border-white/5 pt-8 w-full max-w-lg"
          >
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display text-white">27년+</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Telecom 경력</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display text-white">100%</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">실무형 교육</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display text-white">BMT</div>
              <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">상용화 마일스톤</div>
            </div>
          </motion.div>
        </div>

        {/* Right: Immersive Portrait & Dashboard Artifact */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 50, delay: 0.2 }}
            className="relative w-full max-w-md"
          >
            {/* Holographic Glowing Ring under image */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-cyan to-brand-purple blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse" />
            
            {/* Main glass panel */}
            <div className="relative rounded-3xl overflow-hidden glass-panel border border-white/10 p-5 shadow-2xl flex flex-col gap-4">
              
              {/* Card Header resembling terminal/SaaS control header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest bg-white/5 px-2.5 py-0.5 rounded-full">
                  INST_PROFILE_01
                </div>
              </div>

              {/* Dynamic Image Canvas */}
              <div className="relative aspect-[3/4] w-full bg-slate-950 rounded-2xl overflow-hidden group">
                <img
                  src={imgError ? IMAGES.instructor : IMAGES.localInstructor}
                  alt="최형욱 소장 프로필 사진"
                  className="w-full h-full object-cover object-top transition duration-700 ease-out group-hover:scale-105"
                  onError={() => {
                    // Try hotlinked URL as fallback if local loader failed
                    if (!imgError) {
                      setImgError(true);
                    }
                  }}
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual grid overlay for tech vibe */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F121E] via-transparent to-transparent opacity-80" />

                {/* Left Floating Metadata banner inside image */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-col bg-brand-dark/80 backdrop-blur-md rounded-xl p-4 border border-white/10 shadow-lg">
                  <span className="text-xs text-brand-cyan font-semibold tracking-wider font-mono uppercase mb-0.5">
                    CHIEF INSTRUCTOR
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white tracking-tight">{RESUME_DATA.name}  <span className="text-xs text-slate-400 font-normal">경력 소장</span></h3>
                    <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                      Active Now
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Details Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs border-t border-white/5 pt-3">
                <div className="bg-white/5 p-2.5 rounded-xl border border-white/[0.03]">
                  <span className="text-slate-400 block mb-1">소속 기관</span>
                  <span className="font-bold text-white text-[13px]">한국AI콘텐츠연구소</span>
                </div>
                <div className="bg-white/5 p-2.5 rounded-xl border border-white/[0.03] flex flex-col justify-center">
                  <span className="text-slate-400 block mb-1">엔지니어링 경력</span>
                  <span className="font-bold text-slate-200">총 27년 유무선 실무</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Indicator for Scrolling Down */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 cursor-pointer z-20">
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em]">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-slate-400 hover:text-white" />
        </motion.div>
      </div>
    </section>
  );
}
