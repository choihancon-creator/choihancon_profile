import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Globe } from "lucide-react";
import { IMAGES } from "../constants";

// High-fidelity SVG recreation of Korea AI Contents LAB logo for beautiful crisp fallback loading
export const CustomLogoSvg = ({ className = "h-8" }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {/* Visual Logo Icons Container */}
      <div className="flex items-center gap-1 scale-90 md:scale-100">
        {/* Blue Checkbox */}
        <div className="w-5 h-5 bg-[#1E56A0] rounded flex items-center justify-center shadow-sm">
          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        
        {/* Green Code Symbol */}
        <div className="w-5 h-5 rounded flex items-center justify-center text-[#2EB086] font-bold font-mono text-sm leading-none">
          &lt;/&gt;
        </div>
        
        {/* Orange Bar Chart with Arrow */}
        <div className="w-5 h-5 relative flex items-end gap-[2px] pb-[2px] px-[1px]">
          <div className="w-1 h-1.5 bg-[#F89D13] rounded-t-sm" />
          <div className="w-1 h-3 bg-[#F89D13] rounded-t-sm" />
          <div className="w-1 h-4 bg-[#F89D13] rounded-t-sm" />
          {/* Exponential Arrow */}
          <svg className="absolute -top-[1px] right-0 w-3 h-3 text-[#F89D13]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <polyline points="14 5 21 5 21 12" />
            <line x1="10" y1="16" x2="21" y2="5" />
          </svg>
        </div>
      </div>
      
      {/* English Text Logo */}
      <div className="flex flex-col select-none border-l border-white/10 pl-2 leading-none">
        <span className="text-[10px] font-bold tracking-tight text-white/90">Korea AI Contents</span>
        <span className="text-[7px] text-white/40 tracking-[0.25em] font-light mt-0.5 uppercase">— LAB —</span>
      </div>
    </div>
  );
};

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "About", href: "#about" },
    { name: "Courses", href: "#courses" },
    { name: "Channel", href: "#channel" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <header
      id="header_nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-dark/80 backdrop-blur-md border-b border-white/5 py-4 shadow-[0_10px_35px_-15px_rgba(0,0,0,0.8)]"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Group */}
        <a href="#" className="flex items-center gap-3 group focus:outline-none" id="brand-logo-link">
          {/* Logo image with automatic high-fidelity SVG fallback */}
          {!imageError ? (
            <img
              src={IMAGES.localLogo}
              alt="Korea AI Contents LAB Logo"
              className="h-8 md:h-9 object-contain"
              onError={() => setImageError(true)}
            />
          ) : (
            <CustomLogoSvg className="h-8 md:h-9" />
          )}
          
          <div className="flex flex-col">
            <span className="text-sm md:text-base font-bold text-white tracking-tight group-hover:text-brand-cyan transition-colors leading-tight">
              한국AI콘텐츠연구소
            </span>
            <span className="text-[9px] text-[#94a3b8] font-mono tracking-widest uppercase hidden sm:inline leading-none mt-0.5">
              Telecom &amp; AI Integration
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200 relative group py-2"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-brand-cyan to-brand-purple transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          
          <div className="h-4 w-[1px] bg-white/10" />
          
          <a
            href="#contact"
            className="flex items-center gap-1 px-4 py-2 text-xs font-semibold text-brand-dark bg-gradient-to-r from-brand-cyan to-brand-purple rounded-full hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all duration-300 hover:scale-[1.03]"
          >
            상담 및 의뢰
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>

        {/* Mobile Navigation Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex items-center justify-center p-2 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg focus:outline-none transition-colors"
          aria-label="Toggle menu"
          id="mobile-menu-trigger"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          className="md:hidden absolute top-full left-0 w-full bg-brand-dark/95 backdrop-blur-lg border-b border-white/5 py-6 px-6 shadow-2xl animate-fade-in"
          id="mobile-drawer"
        >
          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-semibold text-slate-300 hover:text-slate-100 py-2 border-b border-white/5 transition-colors"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-1.5 w-full py-3 text-sm font-semibold text-brand-dark bg-gradient-to-r from-brand-cyan to-brand-purple rounded-xl shadow-lg mt-2"
            >
              상담 및 의뢰
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
