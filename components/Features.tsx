import React from 'react';
import { Server, Clock, ShieldAlert, Smartphone, Zap, BarChart3 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Features: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      title: t.features.f1_title,
      description: t.features.f1_desc,
      icon: <Zap className="w-6 h-6 text-gold-500" />,
    },
    {
      title: t.features.f2_title,
      description: t.features.f2_desc,
      icon: <Server className="w-6 h-6 text-gold-500" />,
    },
    {
      title: t.features.f3_title,
      description: t.features.f3_desc,
      icon: <ShieldAlert className="w-6 h-6 text-gold-500" />,
    },
    {
      title: t.features.f4_title,
      description: t.features.f4_desc,
      icon: <Clock className="w-6 h-6 text-gold-500" />,
    },
    {
      title: t.features.f5_title,
      description: t.features.f5_desc,
      icon: <Smartphone className="w-6 h-6 text-gold-500" />,
    },
    {
      title: t.features.f6_title,
      description: t.features.f6_desc,
      icon: <BarChart3 className="w-6 h-6 text-gold-500" />,
    },
  ];

  return (
    <section id="features" className="py-20 bg-slate-900 border-t border-slate-800 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            {t.features.title} <span className="text-gold-500">{t.features.titleHighlight}</span> {t.features.titleEnd}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            {t.features.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="glass-card p-8 rounded-2xl hover:bg-slate-800/80 transition-all hover:-translate-y-1 duration-300 border border-slate-700/50 group">
              <div className="w-14 h-14 bg-slate-800 rounded-xl flex items-center justify-center mb-6 border border-slate-700 group-hover:border-gold-500/50 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;