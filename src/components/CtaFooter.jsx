import React, { useState } from 'react';
import { getPortfolioData } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { ArrowUpRight, Copy, Check, ArrowUp, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';

export default function CtaFooter({ onShowToast, onOpenCv }) {
  const [copied, setCopied] = useState(false);
  const { lang } = useLanguage();
  const { personalData, uiText } = getPortfolioData(lang);
  const t = uiText.footer;

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(personalData.email);
    setCopied(true);
    if (onShowToast) onShowToast(`${t.copiedToast} ${personalData.email}`);
    setTimeout(() => setCopied(false), 2400);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="w-full bg-[#0a0a0a] text-white pt-16 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-12 lg:px-16 relative select-none">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-20">
        
        {/* Giant PARLONS-EN / LET'S TALK Banner */}
        <div className="space-y-6 sm:space-y-8 border-b border-neutral-800 pb-12 sm:pb-20">
          <div className="section-pill-dark">
            <span className="text-[#10d9a0]">●</span>
            <span>{t.pill}</span>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-5xl sm:text-8xl xl:text-9xl font-display font-black tracking-[-0.06em] text-white uppercase leading-[0.85] break-words">
              {t.headlinePrefix}<span className="text-[#10d9a0]">{lang === 'fr' ? '-' : ''}</span>{t.headlineSuffix}
            </h2>
            <div className="text-base sm:text-2xl font-mono text-neutral-400">
              {t.subHeadline}
            </div>
          </div>

          {/* Huge Email Link with Underline Animation & Copy Button */}
          <div className="pt-4 sm:pt-6 flex items-center">
            <a
              href={`mailto:${personalData.email}`}
              onClick={handleCopyEmail}
              className="group inline-flex flex-wrap items-center gap-2.5 sm:gap-3 text-base xs:text-lg sm:text-2xl lg:text-3xl font-mono font-bold lowercase text-white hover:text-[#10d9a0] transition-colors relative break-all sm:break-normal max-w-full"
            >
              <span className="relative lowercase">
                {personalData.email}
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#10d9a0] group-hover:w-full transition-all duration-300"></span>
              </span>
              <span
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/20 group-hover:border-[#10d9a0] flex items-center justify-center text-xs font-bold shrink-0 transition-transform group-hover:scale-110"
                title={t.copyTitle}
              >
                {copied ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#10d9a0]" /> : <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
              </span>
            </a>
          </div>

          {/* CV Button directly under email */}
          <div className="pt-2 sm:pt-3">
            <button
              onClick={onOpenCv}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-white/[0.04] hover:bg-[#10d9a0] text-neutral-300 hover:text-black border border-white/10 hover:border-[#10d9a0] transition-all cursor-pointer group shadow-lg"
            >
              <FileText className="w-3.5 h-3.5 text-[#10d9a0] group-hover:text-black transition-colors" />
              <span>{t.cvButton}</span>
            </button>
          </div>

          {/* Secondary Details Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 pt-4 sm:pt-6 text-xs font-mono">
            <div>
              <div className="text-neutral-500 uppercase mb-1">{t.directPhone}</div>
              <a href={`tel:${personalData.phone}`} className="text-sm font-bold text-white hover:text-[#10d9a0] transition-colors">
                {personalData.phone}
              </a>
            </div>
            <div>
              <div className="text-neutral-500 uppercase mb-1">{t.proNetwork}</div>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#10d9a0] hover:underline"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>{t.linkedinProfile}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div>
              <div className="text-neutral-500 uppercase mb-1">{t.locationLabel}</div>
              <div className="text-sm font-bold text-white">{personalData.location}</div>
            </div>
            <div>
              <div className="text-neutral-500 uppercase mb-1">{t.currentStatus}</div>
              <div className="text-sm font-bold text-[#10d9a0] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#10d9a0] animate-pulse shrink-0"></span>
                <span>{personalData.status}</span>
              </div>
              <div className="text-[11px] text-neutral-400 font-mono mt-0.5">
                {personalData.statusSub}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-Footer: Logo, Nav, Socials, Copyright */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pt-4 sm:pt-6 text-xs text-neutral-400 font-mono text-center sm:text-left">
          
          {/* Logo */}
          <a href="#" className="font-display text-lg font-black text-white">
            MoAmiine<span className="text-[#10d9a0]">.dev</span>
          </a>

          {/* Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 uppercase font-bold text-[10px] sm:text-[11px] tracking-wider">
            <a href="#about" className="hover:text-white transition-colors">{t.navImpact}</a>
            <a href="#services" className="hover:text-white transition-colors">{t.navServices}</a>
            <a href="#projects" className="hover:text-white transition-colors">{t.navProjects}</a>
            <a href="#process" className="hover:text-white transition-colors">{t.navProcess}</a>
            <a href="#why-me" className="hover:text-white transition-colors">{t.navWhyMe}</a>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#10d9a0] transition-colors"
                title="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#10d9a0] transition-colors"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={personalData.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#10d9a0] transition-colors"
                title="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="p-2 sm:p-2.5 rounded-full border border-white/10 hover:border-[#10d9a0] text-white hover:text-[#10d9a0] transition-all cursor-pointer"
              title={t.backToTop}
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Final Copyright */}
        <div className="text-center text-[11px] font-mono text-neutral-600 pt-4">
          ©2026 {personalData.fullName}. {t.rights}
        </div>

      </div>
    </footer>
  );
}
