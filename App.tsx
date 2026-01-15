import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Withdrawals from './components/Withdrawals';
import HowItWorks from './components/HowItWorks';
import RiskManagement from './components/RiskManagement';
import Features from './components/Features';
import TargetAudience from './components/TargetAudience';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-gold-500 selection:text-black">
        <Header />
        <main>
          <Hero />
          <Stats />
          <Withdrawals />
          <HowItWorks />
          <Features />
          <RiskManagement />
          <TargetAudience />
          <Pricing />
          <FAQ />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;