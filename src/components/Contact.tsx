import React, { useState } from "react";
import { 
  Mail, Phone, MapPin, QrCode, Send, ArrowUpRight, 
  CheckCircle, ShieldAlert, Sparkles, Navigation, Minimize2, Map 
} from "lucide-react";
import { IMAGES, RESUME_DATA } from "../constants";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "education",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [qrError, setQrError] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    
    // Simulate high-end server-side API proxy submission
    setTimeout(() => {
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "education",
        message: ""
      });
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute bottom-[10%] left-[20%] w-[450px] h-[450px] rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[30%] right-[10%] w-[350px] h-[350px] rounded-full bg-brand-purple/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-mono text-brand-cyan uppercase tracking-[0.2em] mb-2 font-semibold">
            04 // Let's Collaborate
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            Contact &amp; Location
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            교육 상담, 컨설팅 협력 및 통신/AI 비합 프로젝트 문의에 대해 실시간 기술 지원 채널을 통해 신속히 답변해 드리겠습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Component */}
          <div className="lg:col-span-7" id="contact-form-container">
            <div className="glass-panel border-white/10 rounded-3xl p-6 sm:p-8 relative">
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-brand-cyan animate-pulse" />
                  <h3 className="font-bold text-white text-base text-left">연구소 직통 피드백 서비스</h3>
                </div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest bg-white/5 px-2.5 py-0.5 rounded-full">
                  SECURE_LINK_ON
                </span>
              </div>

              {status === "success" ? (
                <div className="py-12 px-6 text-center flex flex-col items-center justify-center space-y-4 animate-fade-in text-left">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-2">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white tracking-tight">성공적으로 접수되었습니다!</h4>
                  <p className="text-sm text-slate-300 max-w-md leading-relaxed text-center">
                    보내주신 소중한 문의 사항이 한국AI콘텐츠연구소 전문 데스크에 무사히 배달되었습니다. 최형욱 소장이 검토 후 기재해 주신 연락망으로 빠른 답변 드리겠습니다.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-4 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-semibold border border-white/5 transition-all"
                  >
                    새로운 문의 작성하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
                      성함 / 회사명
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="예시: 최형욱, 한국AI연구소"
                      className="w-full bg-white/5 border border-white/5 focus:border-brand-cyan rounded-xl p-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  {/* Mail address */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
                      회신 받으실 이메일 / 연락망
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="예시: custom@domain.com"
                      className="w-full bg-white/5 border border-white/5 focus:border-brand-cyan rounded-xl p-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  {/* Subject category */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="subject" className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
                      문의 목적
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full bg-[#131313] border border-white/10 focus:border-brand-cyan rounded-xl p-3 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                    >
                      <option value="education">AI 실무 교육 과정 참가 신청</option>
                      <option value="network">Telecom 5G / O-RAN 기술 지원 검정</option>
                      <option value="cpp_system">C++ &amp; High-Performance 시스템 개발 의뢰</option>
                      <option value="collab">기타 기술 협력 및 미팅 제안</option>
                    </select>
                  </div>

                  {/* Message content */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
                      상세 문의 내용
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      placeholder="질문하실 세부 교육 스케줄, 기업 맞춤 기술지원 내용 등을 입력해 주세요."
                      className="w-full bg-white/5 border border-white/5 focus:border-brand-cyan rounded-xl p-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors resize-none"
                      required
                    />
                  </div>

                  {/* Status Banner */}
                  {status === "error" && (
                    <div className="flex items-center gap-2 p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs sm:text-sm rounded-xl">
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>필수 입력 항목을 구성원리에 맞게 전부 작성해 주세요.</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full glow-btn py-3.5 bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple text-brand-dark rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
                  >
                    {status === "submitting" ? (
                      <>
                        <span className="h-4 w-4 rounded-full border-2 border-brand-dark border-t-transparent animate-spin" />
                        문의안 실시간 인덱싱 중...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        보내기 (Submit Application)
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

          {/* Right Column: Physical Details, QR, and Beautiful Simulated Map */}
          <div className="lg:col-span-5 flex flex-col gap-6" id="contact-info-panel-container">
            
            {/* 1. Direct Contact Cards card */}
            <div className="glass-panel border-white/10 rounded-3xl p-6 text-left space-y-4">
              <h3 className="font-bold text-white text-base border-b border-white/5 pb-2">Direct Channel</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center border border-white/[0.03] text-brand-cyan shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">CONTACT</span>
                    <a href={`tel:${RESUME_DATA.phone}`} className="font-bold text-white text-sm sm:text-base hover:text-brand-cyan transition-colors">
                      {RESUME_DATA.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center border border-white/[0.03] text-brand-purple shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">EMAIL</span>
                    <a href={`mailto:${RESUME_DATA.email}`} className="font-bold text-white text-sm sm:text-base hover:text-brand-cyan transition-colors">
                      {RESUME_DATA.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center border border-white/[0.03] text-rose-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">ADDRESS</span>
                    <span className="font-bold text-white text-xs sm:text-sm leading-relaxed block pl-0 font-sans">
                      {RESUME_DATA.address}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Apple/Linear Futuristic Map Mockup */}
            <div className="glass-panel border-white/10 rounded-3xl p-5 overflow-hidden relative group">
              <div className="flex items-center justify-between border-b border-white/5 pb-2.5 mb-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono text-left">
                  <Map className="w-3.5 h-3.5 text-brand-cyan" />
                  <span>연구소 위치: 서울 영등포구</span>
                </div>
                <span className="text-[9px] font-mono text-[#F89D13] bg-[#F89D13]/10 px-2 py-0.5 rounded-full">
                  HQ_OFFICE
                </span>
              </div>

              {/* Styled Interactive Canvas mimicking custom dark map platform representation */}
              <div className="relative aspect-[16/10] bg-[#030303] rounded-2xl overflow-hidden border border-white/10 group-hover:border-white/20 transition-colors flex items-center justify-center">
                
                {/* SVG Mock Road Plan Grid */}
                <svg className="absolute inset-0 w-full h-full text-white/[0.02]" fill="none" stroke="currentColor" strokeWidth="1">
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="100%" y2="20" />
                  <line x1="0" y1="60" x2="100%" y2="60" />
                  <line x1="0" y1="100" x2="100%" y2="100" />
                  <line x1="0" y1="140" x2="100%" y2="140" />
                  <line x1="0" y1="180" x2="100%" y2="180" />
                  <line x1="30" y1="0" x2="30" y2="100%" />
                  <line x1="90" y1="0" x2="90" y2="100%" />
                  <line x1="150" y1="0" x2="150" y2="100%" />
                  <line x1="210" y1="0" x2="210" y2="100%" />
                  <line x1="270" y1="0" x2="270" y2="100%" />
                  <line x1="330" y1="0" x2="330" y2="100%" />
                  
                  {/* Styled Roads */}
                  <path d="M0,80 L400,80" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
                  <path d="M180,0 L180,240" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
                  <path d="M60,0 L320,240" stroke="rgba(255,255,255,0.03)" strokeWidth="6" />
                </svg>

                {/* Radar Ring pulse */}
                <div className="absolute top-[35%] left-[45%] h-12 w-12 rounded-full border border-brand-cyan/40 bg-brand-cyan/5 -translate-x-1/2 -translate-y-1/2 animate-ping" />
                <div className="absolute top-[35%] left-[45%] h-6 w-6 rounded-full border border-brand-cyan/60 bg-brand-cyan/10 -translate-x-1/2 -translate-y-1/2" />
                
                {/* Real-time Address pin point */}
                <div className="absolute top-[35%] left-[45%] -translate-x-1/2 -translate-y-1/2 text-rose-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)] z-10 flex flex-col items-center">
                  <MapPin className="w-8 h-8 text-rose-500 fill-rose-500/20" />
                  
                  {/* Floating tooltip block */}
                  <div className="absolute bottom-full mb-1.5 bg-brand-card border border-white/10 px-3 py-1.5 rounded-lg shadow-2xl shrink-0 whitespace-nowrap text-[10px] font-sans tracking-tight text-white flex items-center gap-1.5">
                    <span className="font-bold">도림로145길 HQ</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </div>
                </div>

                {/* Map corner coordinates overlay */}
                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-brand-dark/95 border border-white/5 font-mono text-[8px] text-slate-500 uppercase tracking-widest hidden sm:inline select-none">
                  GPS: 37.5132° N, 126.9015° E
                </div>
              </div>

              {/* Direct route CTA */}
              <a
                href="https://map.naver.com"
                target="_blank"
                rel="noreferrer"
                referrerPolicy="no-referrer"
                className="w-full mt-3 py-2 border border-white/5 hover:border-brand-cyan/20 bg-white/5 text-slate-300 hover:text-white rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5"
              >
                네이버 지도에서 경로 탐색
                <ArrowUpRight className="w-3.5 h-3.5 text-brand-cyan" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
