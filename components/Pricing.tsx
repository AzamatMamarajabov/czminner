import React from 'react';
import { Check, Send, Info } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Pricing: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-slate-900 to-black relative scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-slate-700">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Value Proposition Side */}
            <div className="p-10 md:p-12 flex flex-col justify-center bg-slate-800/80">
              <h2 className="text-3xl font-bold text-white mb-6">{t.pricing.title}</h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                {t.pricing.desc}
              </p>
              
              <ul className="space-y-5">
                {t.pricing.features.map((item: string, i: number) => (
                  <li key={i} className="flex items-center text-slate-200">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mr-3 flex-shrink-0">
                      <Check className="w-4 h-4 text-emerald-500" />
                    </div>
                    <span className="text-base">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-start gap-3 p-4 bg-slate-700/30 rounded-lg">
                <Info className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-slate-400">
                  {t.pricing.easy_setup}
                </p>
              </div>
            </div>

            {/* Pricing Card Side */}
            <div className="bg-slate-900 p-10 md:p-12 flex flex-col items-center justify-center text-center border-l border-slate-700 relative">
               <div className="absolute top-0 right-0 bg-gold-500 text-black text-xs font-bold px-4 py-2 rounded-bl-xl shadow-lg uppercase">
                 {t.pricing.badge}
               </div>
              <p className="text-slate-400 font-medium mb-3 uppercase tracking-wider text-sm">{t.pricing.plan_name}</p>
              <div className="flex items-start justify-center mb-2">
                <span className="text-3xl font-bold text-slate-400 mt-2">$</span>
                <span className="text-7xl font-extrabold text-white">500</span>
              </div>
              <p className="text-emerald-400 text-sm font-bold mb-10 bg-emerald-500/10 px-4 py-1 rounded-full border border-emerald-500/20">
                {t.pricing.no_monthly}
              </p>

              <a 
                href="https://t.me/Millonii47" 
                target="_blank" 
                rel="noreferrer"
                className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black font-bold py-4 px-8 rounded-xl shadow-lg shadow-gold-500/20 transform hover:scale-105 transition-all duration-200 flex items-center justify-center group mb-6"
              >
                {t.pricing.cta}
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <div className="text-center">
                 <p className="text-xs text-slate-500 mb-1">{t.pricing.download}</p>
                 <div className="flex justify-center gap-2 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
                    <span className="text-[10px] border border-slate-700 px-1 rounded">VISA</span>
                    <span className="text-[10px] border border-slate-700 px-1 rounded">Mastercard</span>
                    <span className="text-[10px] border border-slate-700 px-1 rounded">USDT</span>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;