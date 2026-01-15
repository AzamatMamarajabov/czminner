import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ExternalLink, ShieldCheck, Wallet, TrendingUp, CheckCircle, Lock, Activity } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const data = [
  { month: 'Start', gain: 0 },
  { month: 'Jan', gain: 15.4 },
  { month: 'Feb', gain: 32.8 },
  { month: 'Mar', gain: 48.2 },
  { month: 'Apr', gain: 65.5 },
  { month: 'May', gain: 79.1 },
  { month: 'Jun', gain: 94.4 },
  { month: 'Jul', gain: 112.7 },
  { month: 'Aug', gain: 128.9 },
  { month: 'Sep', gain: 145.41 },
];

const Stats: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="stats" className="py-20 bg-slate-900/50 relative scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-2 mb-4 bg-slate-800/80 px-4 py-1.5 rounded-full border border-emerald-500/20 backdrop-blur-sm">
             <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-400 text-xs font-bold tracking-widest uppercase">{t.stats.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            {t.stats.title} <span className="text-emerald-400 glow-text">{t.stats.titleHighlight}</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed font-light">
            {t.stats.description}
          </p>
        </div>

        {/* Verification Strip */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center gap-2 bg-emerald-900/20 border border-emerald-500/30 px-5 py-2 rounded-full backdrop-blur-md">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            <span className="text-emerald-100 text-sm font-semibold tracking-wide">Track Record Verified</span>
          </div>
          <div className="flex items-center gap-2 bg-emerald-900/20 border border-emerald-500/30 px-5 py-2 rounded-full backdrop-blur-md">
            <Lock className="w-5 h-5 text-emerald-500" />
            <span className="text-emerald-100 text-sm font-semibold tracking-wide">Trading Privileges Verified</span>
          </div>
          <div className="flex items-center gap-2 bg-blue-900/20 border border-blue-500/30 px-5 py-2 rounded-full backdrop-blur-md">
            <Activity className="w-5 h-5 text-blue-500" />
            <span className="text-blue-100 text-sm font-semibold tracking-wide">Real USD Account</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart Card */}
          <div className="lg:col-span-2 glass-card rounded-3xl p-8 border border-slate-700/50 flex flex-col justify-between hover:border-slate-600 transition-colors duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white">{t.stats.growth}</h3>
                <p className="text-sm text-slate-400">{t.stats.growth_sub}</p>
              </div>
              <div className="text-right bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20">
                <div className="text-3xl font-black text-emerald-400 glow-text">+145.41%</div>
                <div className="text-xs text-emerald-200/70 font-medium uppercase tracking-wider text-right">{t.stats.total_growth}</div>
              </div>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorGain" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.5} />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickMargin={10} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `+${value}%`} tickMargin={10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                    itemStyle={{ color: '#10b981', fontWeight: 'bold' }}
                    formatter={(value: number) => [`+${value}%`, 'Gain']}
                    cursor={{ stroke: '#475569', strokeWidth: 2 }}
                  />
                  <Area type="monotone" dataKey="gain" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorGain)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Key Metrics Cards */}
          <div className="space-y-4">
            <div className="glass-card p-6 rounded-3xl border-l-4 border-emerald-500 shadow-lg shadow-emerald-500/5 group hover:bg-slate-800/60 transition-all duration-300">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">{t.stats.balance_label}</p>
                  <h4 className="text-4xl font-black text-white tracking-tight group-hover:text-emerald-50 transition-colors">$61,189.72</h4>
                  <p className="text-sm text-emerald-400 mt-2 font-bold flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    + $53,329.87 {t.stats.net_profit}
                  </p>
                </div>
                <div className="p-3 bg-emerald-500/10 rounded-2xl group-hover:bg-emerald-500/20 transition-colors">
                   <Wallet className="text-emerald-500 w-8 h-8" />
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-3xl border-l-4 border-gold-500 shadow-lg shadow-gold-500/5 group hover:bg-slate-800/60 transition-all duration-300">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">{t.stats.withdraw_label}</p>
                  <h4 className="text-4xl font-black text-white tracking-tight group-hover:text-gold-50 transition-colors">$44,600.00</h4>
                  <p className="text-sm text-gold-400 mt-2 font-bold">{t.stats.withdraw_sub}</p>
                </div>
                <div className="p-3 bg-gold-500/10 rounded-2xl group-hover:bg-gold-500/20 transition-colors">
                   <ShieldCheck className="text-gold-500 w-8 h-8" />
                </div>
              </div>
            </div>

             <div className="glass-card p-6 rounded-3xl border-l-4 border-blue-500 shadow-lg shadow-blue-500/5 group hover:bg-slate-800/60 transition-all duration-300">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">{t.stats.daily_label}</p>
                  <h4 className="text-4xl font-black text-white tracking-tight group-hover:text-blue-50 transition-colors">1.00%</h4>
                  <p className="text-sm text-blue-400 mt-2 font-bold">{t.stats.monthly_growth}</p>
                </div>
                <div className="p-3 bg-blue-500/10 rounded-2xl group-hover:bg-blue-500/20 transition-colors">
                   <Activity className="text-blue-500 w-8 h-8" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Grid */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="glass-card p-5 rounded-2xl text-center border border-slate-700/50 hover:bg-slate-800 transition-all hover:scale-105 duration-300">
            <div className="text-3xl font-black text-emerald-400 glow-text">+101.66%</div>
            <div className="text-xs text-slate-500 mt-2 font-bold uppercase tracking-widest">{t.stats.abs_gain}</div>
          </div>
          <div className="glass-card p-5 rounded-2xl text-center border border-slate-700/50 hover:bg-slate-800 transition-all hover:scale-105 duration-300">
             <div className="text-3xl font-black text-red-400">6.19%</div>
             <div className="text-xs text-slate-500 mt-2 font-bold uppercase tracking-widest">{t.hero.stat_drawdown}</div>
          </div>
          <div className="glass-card p-5 rounded-2xl text-center border border-slate-700/50 hover:bg-slate-800 transition-all hover:scale-105 duration-300">
             <div className="text-3xl font-black text-white">REAL</div>
             <div className="text-xs text-slate-500 mt-2 font-bold uppercase tracking-widest">{t.stats.account_type}</div>
          </div>
          <div className="glass-card p-5 rounded-2xl text-center border border-slate-700/50 hover:bg-slate-800 transition-all hover:scale-105 duration-300">
             <div className="text-3xl font-black text-white">1:500</div>
             <div className="text-xs text-slate-500 mt-2 font-bold uppercase tracking-widest">Leverage</div>
          </div>
        </div>

        <div className="mt-16 text-center">
           <a 
             href="https://www.myfxbook.com/members/sonch09/qqqkqe-high-risk/11832927" 
             target="_blank" 
             rel="noreferrer"
             className="inline-flex items-center px-10 py-5 rounded-full bg-slate-800 text-gold-400 hover:text-white hover:bg-gold-600 transition-all font-bold text-lg border border-gold-500/30 shadow-[0_0_20px_rgba(245,158,11,0.15)] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] group active:scale-95"
           >
             <span className="relative flex h-3 w-3 mr-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
             {t.stats.cta_myfxbook} <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
           </a>
           <p className="mt-4 text-xs text-slate-500 font-medium tracking-wide opacity-70">
             {t.stats.disclaimer}
           </p>
        </div>
      </div>
    </section>
  );
};

export default Stats;