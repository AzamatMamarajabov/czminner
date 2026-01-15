import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  const faqs = t.faq.items;

  return (
    <section id="faq" className="py-20 bg-slate-900 relative scroll-mt-28">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">{t.faq.title}</h2>
          <p className="text-slate-400">{t.faq.desc}</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq: any, index: number) => (
            <div key={index} className="glass-card rounded-xl border border-slate-700 overflow-hidden group hover:border-gold-500/30 transition-colors duration-300">
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`font-semibold text-lg pr-4 ${openIndex === index ? 'text-gold-400' : 'text-slate-200 group-hover:text-white'}`}>
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-gold-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-500 group-hover:text-slate-300 flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={`px-6 text-slate-400 leading-relaxed overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-48 py-4 border-t border-slate-700/50 pb-6 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;