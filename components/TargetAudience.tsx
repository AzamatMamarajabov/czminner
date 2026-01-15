import React from 'react';
import { Check, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const TargetAudience: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">{t.audience.title} <span className="text-gold-500">{t.audience.titleHighlight}</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Green Column - For You */}
          <div className="glass-card p-8 rounded-2xl border-t-4 border-emerald-500">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <span className="bg-emerald-500 text-black text-xs font-bold px-2 py-1 rounded mr-3">YES</span>
              {t.audience.yes_title}
            </h3>
            <ul className="space-y-4">
              {t.audience.yes_items.map((item: string, i: number) => (
                <li key={i} className="flex items-start text-slate-300">
                  <Check className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Red Column - Not For You */}
          <div className="glass-card p-8 rounded-2xl border-t-4 border-red-500 opacity-80">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded mr-3">NO</span>
              {t.audience.no_title}
            </h3>
            <ul className="space-y-4">
              {t.audience.no_items.map((item: string, i: number) => (
                <li key={i} className="flex items-start text-slate-400">
                  <X className="w-5 h-5 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TargetAudience;