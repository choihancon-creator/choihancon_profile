import { ArrowUp, Heart } from "lucide-react";
import { RESUME_DATA } from "../constants";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className="bg-brand-dark border-t border-white/10 py-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10 text-center sm:text-left">
        
        {/* Info detail */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-center sm:justify-start gap-2.5">
            <span className="text-sm font-bold text-white tracking-tight">한국AI콘텐츠연구소</span>
            <div className="h-3 w-[1px] bg-white/10" />
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Est. 2024</span>
          </div>
          <p className="text-xs text-slate-500 leading-normal max-w-md">
            헤드 인스트럭터: 최형욱 | 이메일: {RESUME_DATA.email} | 휴대폰: {RESUME_DATA.phone} <br />
            주소: {RESUME_DATA.address} | © {new Date().getFullYear()} Korea AI Contents LAB. All rights reserved.
          </p>
        </div>

        {/* Quick actions: Scroll to top & heart indicator */}
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1 uppercase select-none">
            Crafted with <Heart className="w-3 h-3 text-brand-purple fill-brand-purple/20 animate-pulse" /> for AI Content Pioneers
          </span>
          
          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-xl bg-white/5 hover:bg-brand-cyan/20 border border-white/5 hover:border-brand-cyan/20 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-brand-cyan shrink-0"
            aria-label="Scroll to top"
            id="scroll-to-top-button"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
