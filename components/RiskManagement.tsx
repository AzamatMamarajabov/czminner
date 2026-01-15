import React from 'react';
import { Shield, Lock, AlertTriangle, Activity } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const RiskManagement: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#fbbf24 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span className="text-emerald-400 text-xs font-bold uppercase tracking-wide">{t.risk.badge}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {t.risk.title} <br />
              <span className="text-emerald-400">{t.risk.titleHighlight}</span>
            </h2>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              {t.risk.desc}
            </p>
            
            <ul className="space-y-6">
              <li className="flex items-start">
                <div className="bg-slate-800 p-2 rounded-lg mr-4 border border-slate-700">
                  <Activity className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{t.risk.item1_title}</h4>
                  <p className="text-sm text-slate-400 mt-1">
                    {t.risk.item1_desc}
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-slate-800 p-2 rounded-lg mr-4 border border-slate-700">
                  <Lock className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{t.risk.item2_title}</h4>
                  <p className="text-sm text-slate-400 mt-1">
                    {t.risk.item2_desc}
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-slate-800 p-2 rounded-lg mr-4 border border-slate-700">
                  <Shield className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{t.risk.item3_title}</h4>
                  <p className="text-sm text-slate-400 mt-1">
                    {t.risk.item3_desc}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="glass-card p-8 rounded-2xl border border-slate-800 shadow-2xl shadow-emerald-900/10">
             <div className="flex justify-between items-end mb-8">
                <div>
                   <p className="text-slate-400 uppercase text-xs font-bold tracking-wider mb-1">{t.risk.card_dd}</p>
                   <div className="text-5xl font-bold text-white tracking-tight">6.19%</div>
                </div>
                <div className="text-right">
                   <p className="text-slate-400 uppercase text-xs font-bold tracking-wider mb-1">{t.risk.card_profit}</p>
                   <div className="text-5xl font-bold text-emerald-400 tracking-tight">+145.41%</div>
                </div>
             </div>
             
             {/* Visual Bar representation */}
             <div className="relative pt-6 pb-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                    <span className="text-emerald-500">{t.risk.safe_capital}</span>
                    <span className="text-red-500">{t.risk.at_risk}</span>
                </div>
                <div className="w-full bg-slate-800 h-6 rounded-full overflow-hidden flex">
                    <div className="bg-emerald-500 h-full" style={{ width: '93.81%' }}></div>
                    <div className="bg-red-500 h-full" style={{ width: '6.19%' }}></div>
                </div>
                <div className="flex justify-between text-xs font-medium mt-2 text-slate-500">
                    <span>93.81%</span>
                    <span>6.19%</span>
                </div>
             </div>

             <div className="mt-8 bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
                <p className="text-sm text-slate-300 italic leading-relaxed">
                  "{t.risk.quote}"
                </p>
                <p className="text-right text-xs text-gold-500 font-bold mt-2">— Warren Buffett</p>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RiskManagement;