import React from 'react';
import { Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-black py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
              <Zap className="text-gold-500 w-5 h-5 fill-current" />
            </div>
            <span className="font-extrabold text-xl text-white uppercase">
              CZ <span className="text-gold-400">MINNER</span>
            </span>
          </div>
          <div className="flex space-x-6 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition-colors">{t.footer.links.privacy}</a>
            <a href="#" className="hover:text-white transition-colors">{t.footer.links.terms}</a>
            <a href="https://t.me/Millonii47" className="hover:text-white transition-colors">{t.footer.links.contact}</a>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <p className="text-xs text-slate-500 text-justify leading-relaxed">
            <span className="font-bold text-slate-400">{t.footer.warning_title}</span> {t.footer.warning_text}
          </p>
          <p className="text-center text-slate-600 text-sm mt-8">
            &copy; {new Date().getFullYear()} CZ MINNER EA. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;