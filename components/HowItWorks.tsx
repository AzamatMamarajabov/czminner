import React from 'react';
import { Download, Settings, Banknote } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const HowItWorks: React.FC = () => {
  const { t } = useLanguage();

  const steps = [
    {
      number: "01",
      title: t.how.step1_title,
      description: t.how.step1_desc
    },
    {
      number: "02",
      title: t.how.step2_title,
      description: t.how.step2_desc
    },
    {
      number: "03",
      title: t.how.step3_title,
      description: t.how.step3_desc
    }
  ];

  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            {t.how.title} <span className="text-gold-500">{t.how.titleHighlight}</span>
          </h2>
          <p className="text-slate-400">
            {t.how.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gold-500/30 to-transparent"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-slate-900 shadow-xl flex items-center justify-center mb-6 group hover:border-gold-500 transition-colors duration-300">
                {index === 0 && <Download className="w-10 h-10 text-gold-500" />}
                {index === 1 && <Settings className="w-10 h-10 text-gold-500" />}
                {index === 2 && <Banknote className="w-10 h-10 text-emerald-400" />}
              </div>
              <div className="bg-slate-800/50 rounded-2xl p-6 w-full h-full hover:bg-slate-800 transition-colors">
                <span className="text-5xl font-black text-slate-700/50 absolute top-4 right-8 select-none">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 relative z-10">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed relative z-10">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;