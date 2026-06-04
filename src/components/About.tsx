import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, Mail, Phone, MapPin, Briefcase, GraduationCap, 
  DollarSign, Folder, ChevronRight, CheckCircle2, Bookmark,
  QrCode, FileDown, Layers, Terminal, Sparkles
} from "lucide-react";
import { RESUME_DATA, IMAGES } from "../constants";

export default function About() {
  const [activeTab, setActiveTab] = useState<"dossier" | "experience">("dossier");
  const [qrError, setQrError] = useState(false);

  // Time-stamped history based on the CV details
  const careerTimeline = [
    {
      period: "2018 - 현재",
      company: "HFR Mobile",
      role: "Senior Validation & Core System Engineer",
      achievements: [
        "OPEN RAN 무선 인터페이스 규격 장비 검증 및 품질 안정화 리드",
        "일본 이동통신 상용망 연동 규격 프로젝트 국내외 기술지원 총괄",
        "Multi-vendor 기지국 상호운용성 테스트(BMT) 대응 시나리오 검리"
      ]
    },
    {
      period: "2010 - 2018",
      company: "지피시스 (GPsys)",
      role: "Network Software Team Leader",
      achievements: [
        "GPON OLT 시스템 소프트웨어 개발 및 통신 3사 적합성 시험 대응",
        "Layer 3 스위칭 및 중계 라우팅 엔진 제어 코어 모듈 C/C++ 설계",
        "소프트웨어 핵심 라이브러리 리팩토링으로 시스템 응답속도 15% 개선"
      ]
    },
    {
      period: "1997 - 2010",
      company: "LG전자 (LG Electronics)",
      role: "NMS & Router Software Engineer",
      achievements: [
        "NMS(Network Management System) 엔터프라이즈 모니터링 데몬 국산화 개발",
        "상용 대용량 라우터 제어 보드 펌웨어 및 프로토콜 엔진 설계",
        "광대역 가입자 망 인프라 연동 장치 필드 테스트 및 트러블슈팅 지원"
      ]
    }
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="about" className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Decorative localized glows matching the Professional Polish palette */}
      <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] rounded-full bg-brand-purple/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[300px] h-[300px] rounded-full bg-brand-cyan/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading with Linear style layout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <div className="text-xs font-mono text-brand-cyan uppercase tracking-[0.2em] mb-2 font-semibold">
              01 // Professional Profile
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              About Chief Instructor 최형욱
            </h2>
            <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-xl">
              25년 이상 유무선 네트워크 실무 경력과 통신 시스템 공학 노하우를 녹여낸 독보적인 기술 전문가 아카이브입니다.
            </p>
          </div>

          {/* Interactive Tab Selector */}
          <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10 shrink-0">
            <button
              onClick={() => setActiveTab("dossier")}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                activeTab === "dossier"
                  ? "bg-brand-cyan text-white shadow-md border border-white/10"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              종합 웹 프로필
            </button>
            <button
              onClick={() => setActiveTab("experience")}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                activeTab === "experience"
                  ? "bg-brand-cyan text-white shadow-md border border-white/10"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              상세 타임라인
            </button>
          </div>
        </div>

        {/* Content Container */}
        <AnimatePresence mode="wait">
          {activeTab === "dossier" ? (
            <motion.div
              key="dossier"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Column 1: Sidebar Personal Card (Matches Stitch Portrait details) */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                <div className="glass-panel border-white/10 rounded-2xl p-6 flex flex-col items-center text-center">
                  {/* Photo Space with styled frame */}
                  <div className="relative w-32 h-40 rounded-xl overflow-hidden mb-5 border border-white/10 shadow-lg">
                    <img
                      src={IMAGES.instructor}
                      alt="최형욱 인스트럭터"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = IMAGES.localInstructor;
                      }}
                    />
                  </div>
                  
                  {/* Name and badge */}
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-white tracking-tight">{RESUME_DATA.name}</h3>
                    <span className="bg-brand-cyan/20 border border-brand-cyan/30 text-brand-cyan text-[10px] px-2 py-0.5 rounded-full font-bold">
                      {RESUME_DATA.badge}
                    </span>
                  </div>
                  
                  <span className="text-xs text-slate-400 mb-6 block font-mono">{RESUME_DATA.genderAge}</span>
                  
                  {/* Local Info list */}
                  <div className="w-full border-t border-white/5 pt-5 space-y-3.5 text-left text-xs sm:text-sm">
                    <div className="flex items-center justify-between text-slate-300">
                      <div className="flex items-center gap-2 text-slate-400 font-medium">
                        <Mail className="w-4 h-4 text-brand-purple" />
                        <span>이메일</span>
                      </div>
                      <span className="font-mono">{RESUME_DATA.email}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <div className="flex items-center gap-2 text-slate-400 font-medium">
                        <Phone className="w-4 h-4 text-brand-cyan" />
                        <span>휴대폰</span>
                      </div>
                      <span className="font-mono">{RESUME_DATA.phone}</span>
                    </div>
                    <div className="flex flex-col gap-1 border-t border-white/5 pt-3">
                      <div className="flex items-center gap-2 text-slate-400 font-medium text-xs mb-1">
                        <MapPin className="w-3.5 h-3.5 text-rose-400" />
                        <span>주소</span>
                      </div>
                      <span className="text-slate-250 text-xs pl-5 leading-relaxed">{RESUME_DATA.address}</span>
                    </div>
                  </div>
                </div>

                {/* PDF Print Dispatcher card */}
                <div className="glass-panel border-white/10 rounded-2xl p-6 text-center flex flex-col items-center">
                  <Bookmark className="w-8 h-8 text-brand-cyan mb-2" />
                  <h4 className="font-bold text-white text-sm mb-1">프린트 및 PDF 다운로드</h4>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                    A4 규격 레주메 출력 및 파일 변환을 위한 인쇄 최적화 인터페이스를 완벽 지원합니다.
                  </p>
                  <button
                    onClick={handlePrint}
                    className="w-full py-2.5 bg-gradient-to-r from-brand-cyan to-brand-blue text-brand-dark rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-[0_4px_12px_rgba(34,211,238,0.2)] hover:shadow-[0_4px_18px_rgba(34,211,238,0.4)] hover:scale-[1.01]"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    PDF 파일 저장 / 인쇄하기
                  </button>
                </div>
              </div>

              {/* Column 2: Large details pane (Brief summaries & skills) */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                
                {/* 1. Summary Cards Quadrant (Matches 4 top cards from Stitch) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {RESUME_DATA.summaryCards.map((card, idx) => {
                    return (
                      <div
                        key={idx}
                        className="bg-brand-card/40 border border-white/5 rounded-xl p-4 flex flex-col hover:border-brand-cyan/20 transition-all duration-300"
                      >
                        <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-3">
                          <span>{card.title}</span>
                          {/* Dynamically matching icons */}
                          {card.iconName === "Briefcase" && <Briefcase className="w-4 h-4 text-brand-cyan" />}
                          {card.iconName === "GraduationCap" && <GraduationCap className="w-4 h-4 text-brand-purple" />}
                          {card.iconName === "DollarSign" && <DollarSign className="w-4 h-4 text-emerald-400" />}
                          {card.iconName === "FolderOpen" && <Folder className="w-4 h-4 text-[#F89D13]" />}
                        </div>
                        <div className="font-bold text-white text-sm sm:text-base mb-1 tracking-tight truncate">
                          {card.value}
                        </div>
                        <div className="text-[10px] text-slate-400">{card.subText}</div>
                      </div>
                    );
                  })}
                </div>

                {/* 2. Brief Intro Section */}
                <div className="glass-panel border-white/5 rounded-2xl p-6 sm:p-8">
                  <div className="flex items-center gap-2 mb-5 border-b border-white/5 pb-3">
                    <Layers className="w-4 h-4 text-brand-cyan" />
                    <h3 className="font-bold text-white text-base">간략 소개</h3>
                  </div>
                  <div className="text-slate-300 text-xs sm:text-sm leading-relaxed space-y-4">
                    <p className="font-bold text-white border-l-2 border-brand-cyan pl-3 py-1 bg-brand-cyan/5 rounded-r">
                      "{RESUME_DATA.briefIntro[0]}"
                    </p>
                    <p>{RESUME_DATA.briefIntro[1]}</p>
                    <p>{RESUME_DATA.briefIntro[2]}</p>
                    <p>{RESUME_DATA.briefIntro[3]}</p>
                    <p>{RESUME_DATA.briefIntro[4]}</p>
                  </div>
                </div>

                {/* 3. Core Competencies & My Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Core Competencies */}
                  <div className="glass-panel border-white/5 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-5 border-b border-white/5 pb-3">
                      <Sparkles className="w-4 h-4 text-brand-purple" />
                      <h4 className="font-bold text-white text-sm">핵심 역량</h4>
                    </div>
                    <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
                      {RESUME_DATA.coreCompetencies.map((comp, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                          <span>{comp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills Tag pill items */}
                  <div className="glass-panel border-white/5 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-5 border-b border-white/5 pb-3">
                      <Terminal className="w-4 h-4 text-brand-cyan" />
                      <h4 className="font-bold text-white text-sm">나의 기술 보유 스택</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {RESUME_DATA.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 border border-white/5 text-slate-300 hover:text-white hover:bg-brand-cyan/10 hover:border-brand-cyan/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* QR Code footer mirroring Stitch Design */}
                <div className="glass-panel border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                  <div className="text-center sm:text-left">
                    <h5 className="font-bold text-white text-sm flex items-center justify-center sm:justify-start gap-1.5 mb-1">
                      <QrCode className="w-4 h-4 text-brand-cyan" />
                      포트폴리오 Profile QR Code
                    </h5>
                    <p className="text-xs text-slate-400">
                      카메라로 아래 QR코드를 스캔하시면 언제 어디서나 최형욱 인스트럭터의 디지털 카드를 바로 불러올 수 있습니다.
                    </p>
                  </div>
                  
                  {/* QR Image Frame */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="bg-white p-1 rounded-lg border border-white/10 shadow-md">
                      <img
                        src={qrError ? IMAGES.qrCode : IMAGES.qrCode}
                        alt="Profile QR Code"
                        className="w-16 h-16 object-contain"
                        onError={() => setQrError(true)}
                      />
                    </div>
                    <span className="text-[9px] font-mono tracking-widest text-slate-400 mt-1.5 uppercase">PROFILE LINK</span>
                  </div>
                </div>

              </div>
            </motion.div>
          ) : (
            <motion.div
              key="experience"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto flex flex-col gap-8 relative pb-6"
            >
              {/* Timeline layout with connection lines */}
              <div className="absolute top-0 bottom-0 left-4 md:left-1/2 -translate-x-[1px] w-[2px] bg-gradient-to-b from-brand-cyan via-brand-purple to-transparent opacity-20 pointer-events-none" />

              {careerTimeline.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className={`flex flex-col md:flex-row w-full gap-4 md:gap-8 items-stretch relative ${
                      isEven ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* timeline node icon */}
                    <div className="absolute left-4 md:left-1/2 -translate-x-[9px] top-6 w-4 h-4 rounded-full bg-brand-dark border-2 border-brand-cyan shadow-[0_0_10px_rgba(34,211,238,0.4)] z-10" />

                    {/* Timeline Data Card */}
                    <div className="w-full md:w-1/2 pl-12 md:pl-0">
                      <div className="glass-panel border-white/10 rounded-2xl p-6 relative hover:border-brand-cyan/30 transition-all duration-300">
                        <span className="text-xs font-mono text-brand-cyan font-bold tracking-wider mb-2 block">
                          {item.period}
                        </span>
                        
                        <div className="flex items-baseline gap-2 mb-1 flex-wrap">
                          <h4 className="text-lg font-bold text-white tracking-tight">{item.company}</h4>
                          <span className="text-xs text-slate-400 font-medium">{item.role}</span>
                        </div>
                        
                        <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-300 pl-1">
                          {item.achievements.map((ach, aIdx) => (
                            <li key={aIdx} className="flex gap-2 items-start">
                              <span className="h-1.5 w-1.5 bg-brand-cyan rounded-full shrink-0 mt-2" />
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Empty spacing box for layout balance on big screens */}
                    <div className="hidden md:block w-1/2" />
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
