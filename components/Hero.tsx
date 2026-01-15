import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background Gradient Blob */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full z-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-emerald-500/30 mb-8">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-emerald-400 text-sm font-semibold tracking-wide uppercase">{t.hero.badge}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
          {t.hero.titleLine1} <br />
          <span className="text-gradient-gold">{t.hero.titleLine2}</span>
        </h1>

        <p className="mt-4 max-w-2xl text-xl text-slate-400 mb-10 leading-relaxed">
          {t.hero.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a href="#stats" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-black bg-gold-500 hover:bg-gold-600 md:text-lg transition-all shadow-lg shadow-gold-500/25 hover:scale-105">
            {t.hero.cta_primary}
            <ArrowRight className="ml-2 w-5 h-5" />
          </a>
          <a href="https://www.myfxbook.com/members/sonch09/qqqkqe-high-risk/11832927" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-8 py-4 border border-slate-600 text-base font-medium rounded-xl text-slate-200 bg-slate-800/50 hover:bg-slate-800 md:text-lg transition-all backdrop-blur-sm">
            {t.hero.cta_secondary}
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 text-center">
          <div className="p-4 border-r border-slate-800 last:border-0">
            <div className="text-3xl font-bold text-emerald-400">+145.41%</div>
            <div className="text-sm text-slate-500 mt-1 uppercase tracking-wider font-medium">{t.hero.stat_growth}</div>
          </div>
          <div className="p-4 border-r border-slate-800 last:border-0">
            <div className="text-3xl font-bold text-white">$53,329</div>
            <div className="text-sm text-slate-500 mt-1 uppercase tracking-wider font-medium">{t.hero.stat_profit}</div>
          </div>
          <div className="p-4 border-r border-slate-800 last:border-0">
            <div className="text-3xl font-bold text-emerald-400">$44,600</div>
            <div className="text-sm text-slate-500 mt-1 uppercase tracking-wider font-medium">{t.hero.stat_withdraw}</div>
          </div>
          <div className="p-4">
            <div className="text-3xl font-bold text-white">6.19%</div>
            <div className="text-sm text-slate-500 mt-1 uppercase tracking-wider font-medium">{t.hero.stat_drawdown}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;