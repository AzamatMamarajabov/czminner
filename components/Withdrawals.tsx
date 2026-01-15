import React from 'react';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Withdrawals: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="py-16 bg-gradient-to-r from-emerald-900/20 to-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              {t.withdrawals.title} <br />
              <span className="text-emerald-400">{t.withdrawals.titleHighlight}</span> {t.withdrawals.titleEnd}
            </h2>
            <p className="text-slate-400">
              {t.withdrawals.desc}
            </p>
          </div>

          <div className="flex-1 w-full">
            <div className="glass-card p-6 rounded-xl border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.1)]">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-500/20 p-2 rounded-lg">
                    <ArrowUpRight className="text-emerald-400 w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs uppercase font-bold">{t.withdrawals.card_total}</div>
                    <div className="text-white font-medium">{t.withdrawals.card_real}</div>
                  </div>
                </div>
                <div className="text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full text-xs flex items-center">
                  <CheckCircle2 className="w-3 h-3 mr-1" /> {t.withdrawals.verified}
                </div>
              </div>
              
              <div className="flex items-baseline gap-1">
                <span className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">$44,600.00</span>
              </div>
              <div className="mt-2 text-sm text-slate-400">
                {t.withdrawals.subtext}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Withdrawals;