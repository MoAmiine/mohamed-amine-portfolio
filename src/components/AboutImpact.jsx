import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { getPortfolioData } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles } from 'lucide-react';

export default function AboutImpact() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const { lang } = useLanguage();
  const { personalData, uiText } = getPortfolioData(lang);
  const t = uiText.about;

  const titleLines = [
    { text: t.titleLines[0], color: "text-black" },
    { text: t.titleLines[1], color: "text-black" },
    { text: t.titleLines[2], color: "text-neutral-400" }
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="w-full bg-[#f6f6f4] text-black py-16 sm:py-28 px-4 sm:px-12 lg:px-16 border-b border-neutral-300 relative select-none"
    >
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-20">
        
        {/* Top Section Pill */}
        <div className="flex items-center justify-between">
          <div className="section-pill-light">
            <span className="text-[#10d9a0]">●</span>
            <span>{t.pill}</span>
          </div>
          <div className="hidden sm:block text-[11px] font-mono text-neutral-500 uppercase tracking-widest">
            {t.schoolMeta}
          </div>
        </div>

        {/* Main Grid: Title + Bio Left & Large Studio Portrait Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Giant 3-Line Title + Role + Bio */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="space-y-2">
              {titleLines.map((line, lineIdx) => (
                <div key={line.text} className="overflow-hidden">
                  <motion.div
                    initial={{ y: 80, filter: "blur(10px)", opacity: 0 }}
                    animate={isInView ? { y: 0, filter: "blur(0px)", opacity: 1 } : {}}
                    transition={{
                      duration: 0.8,
                      delay: lineIdx * 0.14,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    className={`text-4xl xs:text-5xl sm:text-6xl xl:text-7xl font-display font-black tracking-[-0.05em] leading-[0.92] ${line.color} break-words`}
                  >
                    {line.text}
                  </motion.div>
                </div>
              ))}
            </div>

            {/* Rotating Sparkles & Name / Role (small photo removed) */}
            <div className="flex items-center gap-4 pt-1">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="shrink-0"
              >
                <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-[#10d9a0]" />
              </motion.div>
              <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
                MOHAMED AMINE TELJAOUI<br />
                <span className="text-black">{t.roleBadge}</span>
              </div>
            </div>

            {/* Bio Paragraph */}
            <div className="space-y-4 pt-2">
              <div className="text-[11px] font-mono font-bold tracking-[0.2em] text-neutral-500 uppercase">
                {t.sectionLabel}
              </div>
              <p className="text-xs sm:text-[13px] font-bold text-neutral-800 leading-relaxed uppercase tracking-wider text-justify border-l-2 border-[#10d9a0] pl-4">
                {personalData.bio}
              </p>
              <div className="text-xs text-neutral-600 font-medium leading-relaxed">
                {t.subTextPrefix} <strong>MERN Stack</strong> {t.and} <strong>Laravel / Nest.js</strong>.
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10d9a0] animate-pulse"></span>
                <span>{t.stageBadge}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Large Studio Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative w-full aspect-[4/4.3] sm:aspect-[4/4.2] bg-[#050505] rounded-3xl overflow-hidden border border-black/15 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.38)] group">
              {/* Subtle Blueprint Grid + Ambient Mint Glow */}
              <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(16,217,160,0.14),transparent_68%)] pointer-events-none"></div>

              {/* Architectural Corner Plus Markers */}
              <span className="absolute top-4 right-5 text-white/25 font-mono text-xs pointer-events-none z-20">+</span>
              <span className="absolute bottom-20 left-5 text-white/25 font-mono text-xs pointer-events-none z-20">+</span>

              {/* Top Left Status Pill */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold uppercase tracking-widest text-white">
                <span className="w-2 h-2 rounded-full bg-[#10d9a0] animate-pulse"></span>
                <span>MERN • LARAVEL • NEST.JS</span>
              </div>

              {/* Main Studio Portrait */}
              <img
                src="/images/about-portrait.jpg"
                alt="Mohamed Amine Teljaoui"
                className="relative z-10 w-full h-full object-cover object-[center_12%] filter contrast-[1.06] brightness-[1.02] group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              />

              {/* Bottom Gradient & Editorial Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black via-black/70 to-transparent z-20 pointer-events-none"></div>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 z-30 flex items-end justify-between gap-4">
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#10d9a0] mb-1">
                    {t.roleBadge}
                  </div>
                  <div className="text-base sm:text-xl font-display font-black uppercase tracking-tight text-white">
                    MOHAMED AMINE TELJAOUI
                  </div>
                </div>
                <div className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-white uppercase shrink-0">
                  {personalData.year}
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Stats Row: "72+" Style Big Counters */}
        <div className="pt-10 sm:pt-16 border-t border-neutral-300 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-8">
          {personalData.stats.map((s, idx) => (
            <div key={s.label} className="space-y-1 text-center sm:text-left flex flex-col items-center sm:items-start">
              <div className="text-5xl sm:text-7xl xl:text-8xl font-display font-black tracking-[-0.06em] text-black">
                {s.number}
              </div>
              <div className="text-xs font-mono font-bold tracking-wider text-[#10d9a0] uppercase">
                {s.label}
              </div>
              <div className="text-[11px] text-neutral-500 font-mono uppercase">
                {s.sub}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
