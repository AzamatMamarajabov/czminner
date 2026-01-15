import React, { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const telegramLink = "https://t.me/Millonii47";

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    const element = document.getElementById(id);
    if (element) {
      // Scroll margin is handled by CSS (scroll-mt-28) in the sections, 
      // but we use scrollIntoView for smooth behavior
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 glass-card border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={scrollToTop}>
            <div className="w-8 h-8 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center shadow-lg shadow-gold-500/20">
              <Zap className="text-black w-5 h-5 fill-current" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white uppercase">
              CZ <span className="text-gold-400">MINNER</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-baseline space-x-8">
              <a href="#stats" onClick={(e) => handleNavClick(e, 'stats')} className="hover:text-gold-400 px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer">{t.nav.stats}</a>
              <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="hover:text-gold-400 px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer">{t.nav.features}</a>
              <a href="#pricing" onClick={(e) => handleNavClick(e, 'pricing')} className="hover:text-gold-400 px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer">{t.nav.pricing}</a>
              <a href="#faq" onClick={(e) => handleNavClick(e, 'faq')} className="hover:text-gold-400 px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer">{t.nav.faq}</a>
            </div>

            {/* Language Switcher */}
            <div className="flex items-center gap-2 bg-slate-800 rounded-full p-1 border border-slate-700">
               <button 
                 onClick={() => setLanguage('uz')}
                 className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${language === 'uz' ? 'bg-gold-500 text-black' : 'text-slate-400 hover:text-white'}`}
               >
                 UZ
               </button>
               <button 
                 onClick={() => setLanguage('ru')}
                 className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${language === 'ru' ? 'bg-gold-500 text-black' : 'text-slate-400 hover:text-white'}`}
               >
                 RU
               </button>
            </div>
          </div>

          <div className="hidden md:block">
            <a 
              href={telegramLink}
              target="_blank"
              rel="noreferrer"
              className="bg-gold-500 hover:bg-gold-600 text-black px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-gold-500/20"
            >
              {t.nav.buy}
            </a>
          </div>

          <div className="-mr-2 flex md:hidden items-center gap-4">
             {/* Mobile Language Switcher */}
            <div className="flex items-center gap-1 bg-slate-800 rounded-full p-1 border border-slate-700">
               <button 
                 onClick={() => setLanguage('uz')}
                 className={`px-2 py-1 rounded-full text-xs font-bold transition-all ${language === 'uz' ? 'bg-gold-500 text-black' : 'text-slate-400'}`}
               >
                 UZ
               </button>
               <button 
                 onClick={() => setLanguage('ru')}
                 className={`px-2 py-1 rounded-full text-xs font-bold transition-all ${language === 'ru' ? 'bg-gold-500 text-black' : 'text-slate-400'}`}
               >
                 RU
               </button>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden glass-card border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#stats" onClick={(e) => handleNavClick(e, 'stats')} className="block px-3 py-2 rounded-md text-base font-medium hover:text-gold-400 cursor-pointer">{t.nav.stats}</a>
            <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="block px-3 py-2 rounded-md text-base font-medium hover:text-gold-400 cursor-pointer">{t.nav.features}</a>
            <a href="#pricing" onClick={(e) => handleNavClick(e, 'pricing')} className="block px-3 py-2 rounded-md text-base font-medium hover:text-gold-400 cursor-pointer">{t.nav.pricing}</a>
            <a href="#faq" onClick={(e) => handleNavClick(e, 'faq')} className="block px-3 py-2 rounded-md text-base font-medium hover:text-gold-400 cursor-pointer">{t.nav.faq}</a>
            <a 
              href={telegramLink}
              target="_blank"
              rel="noreferrer"
              className="block w-full text-center mt-4 bg-gold-500 text-black px-6 py-3 rounded-lg font-bold"
            >
              {t.nav.buy}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;