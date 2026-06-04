import { motion } from "motion/react";
import { 
  Youtube, BookOpen, Github, ArrowUpRight, Radio, 
  MessageSquare, Star, ArrowRight, Eye 
} from "lucide-react";
import { CHANNEL_DATA, ChannelItem } from "../constants";

export default function Channel() {
  return (
    <section id="channel" className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Decorative cosmic items */}
      <div className="absolute top-[40%] right-[-10%] w-[380px] h-[380px] rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[10%] left-[-15%] w-[420px] h-[420px] rounded-full bg-brand-purple/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <div className="text-xs font-mono text-brand-cyan uppercase tracking-[0.2em] mb-2 font-semibold">
              03 // Communication Hubs
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              Technical Media &amp; Channels
            </h2>
            <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-xl">
              유튜브, 블로그, 깃허브 등 다양한 창구에서 오픈 소스 공유 및 AI/임베디드 관련 심도 깊은 기술 가이드를 정기 연재하고 있습니다.
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 bg-white/5 border border-white/5 px-3.5 py-1.5 rounded-full shrink-0">
            <Radio className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
            <span>최신 테크 데이터 연동 완료</span>
          </div>
        </div>

        {/* Channels Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="channels-grid-container">
          {CHANNEL_DATA.map((item: ChannelItem, idx: number) => {
            return (
              <motion.a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden border border-white/5 bg-gradient-to-br ${item.color} transition-all duration-500 hover:-translate-y-1 block group`}
              >
                {/* Visual Glass Filter overlay inside card */}
                <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-[1px] pointer-events-none" />

                <div className="relative z-10 w-full">
                  {/* Card upper info row */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-6">
                    <span className="px-2.5 py-1 rounded bg-white/10 text-white font-mono text-[10px] font-bold tracking-wider uppercase border border-white/5">
                      {item.badge}
                    </span>
                    {/* Platform matching icons */}
                    {item.platform === "Youtube" && <Youtube className="w-5 h-5 text-red-500" />}
                    {item.platform === "Blog" && <BookOpen className="w-5 h-5 text-emerald-400" />}
                    {item.platform === "Github" && <Github className="w-5 h-5 text-white" />}
                  </div>

                  <div className="text-left">
                    <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-brand-cyan transition-colors mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono italic mb-4 font-semibold">{item.name}</p>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                      {item.desc}
                    </p>
                  </div>

                  {/* Active Feed List / Highlights */}
                  <div className="space-y-3.5 mb-6 text-left">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                      REACTIVE FEED HIGHLIGHTS
                    </span>
                    <div className="space-y-2.5">
                      {item.recentPosts.map((post, pIdx) => (
                        <div
                          key={pIdx}
                          className="bg-brand-dark/40 border border-white/[0.03] hover:border-white/10 p-3 rounded-xl flex items-start justify-between gap-3.5 transition-all"
                        >
                          <p className="text-xs text-slate-200 line-clamp-1 leading-snug font-medium">
                            {post.title}
                          </p>
                          <span className="text-[10px] font-mono text-slate-400 shrink-0 uppercase">{post.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer details inside card */}
                <div className="relative z-10 flex items-center justify-between border-t border-white/5 pt-5 group-hover:border-white/10 mt-2 text-left">
                  <div className="flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-400 font-mono font-bold tracking-wide">{item.stats}</span>
                  </div>

                  <span className="flex items-center gap-1 text-xs font-bold text-brand-cyan group-hover:translate-x-1.5 transition-transform duration-305">
                    채널 바로가기
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
