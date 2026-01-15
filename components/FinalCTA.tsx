import React from 'react';
import { ArrowRight, Send, Phone, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const FinalCTA: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-800">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gold-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-gold-500/30 shadow-lg shadow-gold-500/10 mb-8">
           <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
            </span>
           <span className="text-gold-400 text-xs font-bold uppercase tracking-widest">{t.cta.badge}</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
          {t.cta.title} <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
             {t.cta.titleHighlight}
          </span>
        </h2>
        
        <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          {t.cta.desc}
        </p>

        <div className="bg-slate-900/50 backdrop-blur-md border border-slate-700/50 rounded-3xl p-8 max-w-3xl mx-auto mb-12">
           <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-left">
                 <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">{t.cta.investment}</p>
                 <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-extrabold text-white">$500</span>
                    <span className="text-slate-500 line-through text-lg">$1200</span>
                 </div>
                 <p className="text-emerald-400 text-xs font-bold mt-2 flex items-center">
                    <ShieldCheck className="w-3 h-3 mr-1" /> {t.cta.lifetime}
                 </p>
              </div>
              
              <div className="flex flex-col gap-3 w-full md:w-auto">
                 <a 
                   href="https://t.me/Millonii47" 
                   target="_blank" 
                   rel="noreferrer"
                   className="flex items-center justify-center px-8 py-4 bg-gold-500 hover:bg-gold-600 text-black font-bold rounded-xl transition-all hover:scale-105 hover:shadow-lg hover:shadow-gold-500/20 text-lg"
                 >
                   {t.cta.btn_buy} <ArrowRight className="ml-2 w-5 h-5" />
                 </a>
                 <a 
                   href="https://t.me/Millonii47" 
                   target="_blank" 
                   rel="noreferrer"
                   className="flex items-center justify-center px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl transition-all border border-slate-600 hover:border-slate-500"
                 >
                   <Send className="w-4 h-4 mr-2" /> {t.cta.btn_tg}
                 </a>
              </div>
           </div>
           
           <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-center gap-6 text-slate-400">
              <div className="flex items-center gap-2">
                 <Phone className="w-4 h-4 text-gold-500" />
                 <span className="font-semibold text-white">+998 90 049 51 51</span>
              </div>
              <span className="hidden md:block w-1 h-1 bg-slate-700 rounded-full"></span>
              <div className="text-sm">
                 {t.cta.contact}
              </div>
           </div>
        </div>
        
        <p className="text-xs text-slate-600 max-w-3xl mx-auto text-justify leading-relaxed">
          <span className="font-bold text-slate-500">{t.cta.risk_title}</span> {t.cta.risk_text}
        </p>

      </div>
    </section>
  );
};

export default FinalCTA;