import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, Calendar, Users, CheckCircle2, ChevronDown, 
  ChevronUp, GraduationCap, Cpu, Layers, Code 
} from "lucide-react";
import { COURSES_DATA, Course } from "../constants";

export default function Courses() {
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);

  const toggleSyllabus = (courseId: string) => {
    if (expandedCourseId === courseId) {
      setExpandedCourseId(null);
    } else {
      setExpandedCourseId(courseId);
    }
  };

  return (
    <section id="courses" className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute top-[20%] left-[-15%] w-[400px] h-[400px] rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[450px] h-[450px] rounded-full bg-brand-purple/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-mono text-brand-cyan uppercase tracking-[0.2em] mb-2 font-semibold">
            02 // Technical Curriculums
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            인공지능 실무 &amp; 인프라 엔지니어링 마스터 클래스
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            한국AI콘텐츠연구소에서 제공하는 독자적인 하이엔드 실전 실무 커리큘럼입니다. 
            현업 마스터의 밀착 전수 과정으로 설계되었습니다.
          </p>
        </div>

        {/* Courses Interactive List/Grid */}
        <div className="grid grid-cols-1 gap-8" id="courses-catalog-container">
          {COURSES_DATA.map((course: Course) => {
            const isExpanded = expandedCourseId === course.id;
            return (
              <div
                key={course.id}
                className={`group rounded-2xl border transition-all duration-500 overflow-hidden ${
                  isExpanded
                    ? "bg-brand-card/90 border-brand-cyan/20 glow-card-active"
                    : "bg-brand-card/30 border-white/5 hover:border-white/10 hover:bg-brand-card/50"
                }`}
              >
                {/* Course Header Summary */}
                <div className="p-6 sm:p-8 flex flex-col md:flex-row items-start justify-between gap-6 relative">
                  
                  {/* Title & Description Group */}
                  <div className="flex-grow space-y-4 text-left">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-bold text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/10 uppercase tracking-wider font-mono">
                        {course.tag}
                      </span>
                      {/* Icons according to tags */}
                      {course.tag.includes("AI") && <SparklesIcon className="w-4 h-4 text-brand-cyan animate-pulse" />}
                      {course.tag.includes("Telecom") && <Cpu className="w-4 h-4 text-brand-purple" />}
                      {course.tag.includes("System") && <Code className="w-4 h-4 text-emerald-400" />}
                    </div>
                    
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-brand-cyan transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-xs text-slate-400 font-mono mt-1 font-medium">{course.subtitle}</p>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed max-w-4xl pt-1">
                      {course.description}
                    </p>

                    {/* Meta Specifications */}
                    <div className="flex flex-wrap items-center gap-y-2 gap-x-6 pt-2 text-xs text-slate-400 font-mono">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-brand-purple" />
                        <span>수강 일정: {course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-brand-cyan" />
                        <span>대상자: {course.target}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Actions Block */}
                  <div className="md:self-center shrink-0 w-full md:w-auto text-left md:text-right">
                    <button
                      onClick={() => toggleSyllabus(course.id)}
                      className={`w-full md:w-auto px-5 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                        isExpanded
                          ? "bg-brand-cyan text-brand-dark"
                          : "bg-white/5 text-white hover:bg-white/10 border border-white/5"
                      }`}
                    >
                      {isExpanded ? (
                        <>
                          커리큘럼 닫기
                          <ChevronUp className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          자세한 커리큘럼 보기
                          <ChevronDown className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                </div>

                {/* Expanded Curriculum Drawer */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="border-t border-white/5 bg-slate-950/80"
                    >
                      <div className="p-6 sm:p-8 space-y-8">
                        {/* Course Benefits Quadrant */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {course.features.map((feature, fIdx) => (
                            <div key={fIdx} className="bg-white/5 p-4 rounded-xl border border-white/[0.03] space-y-2">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                                <span className="text-xs font-mono text-slate-300 font-bold uppercase">KEY VALUE // 0{fIdx + 1}</span>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed pl-6">
                                {feature}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Weekly Breakdown Timeline */}
                        <div className="space-y-4">
                          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono border-l-2 border-brand-purple pl-2.5">
                            Detailed Week-by-Week Curriculum
                          </h4>
                          
                          <div className="grid grid-cols-1 gap-4 mt-4">
                            {course.curriculum.map((weekData, wIdx) => (
                              <div
                                key={wIdx}
                                className="bg-brand-dark/40 border border-white/5 rounded-xl p-5 sm:p-6 hover:border-brand-purple/20 transition-all"
                              >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5 mb-3.5">
                                  <span className="px-2 py-0.5 rounded bg-brand-purple/10 text-brand-purple font-mono text-xs font-bold border border-brand-purple/10 uppercase py-1 leading-none">
                                    {weekData.week}
                                  </span>
                                  <h5 className="font-bold text-white text-sm sm:text-base flex-grow sm:pl-3 tracking-tight">
                                    {weekData.topic}
                                  </h5>
                                </div>
                                
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-400">
                                  {weekData.details.map((detail, dIdx) => (
                                    <li key={dIdx} className="flex gap-2 items-start pl-1">
                                      <span className="text-brand-purple font-mono font-bold shrink-0">•</span>
                                      <span className="text-slate-300 font-medium">{detail}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Sparkles local icon representation
function SparklesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
