import React from 'react';
import { motion } from 'framer-motion';
import { Bot, TrendingDown, Route, ShieldCheck } from 'lucide-react';

const AIPriceAnalysis = () => {
  return (
    <section className="relative w-full py-12 px-6 lg:px-12 mb-20">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring" }}
          className="w-full rounded-3xl p-1 overflow-hidden relative"
          style={{ background: 'rgba(15,23,42,0.8)', border: '1px solid rgba(99,102,241,0.2)' }}
        >
          {/* Animated gradient border effect — blue/cyan AI theme */}
          <div className="absolute inset-0 opacity-40 blur-xl animate-pulse" style={{ background: 'linear-gradient(135deg, #3B82F6, #06B6D4, #6366F1)' }}></div>
          
          <div className="relative rounded-[22px] p-8 md:p-12 flex flex-col lg:flex-row items-center gap-12 z-10 backdrop-blur-2xl" style={{ background: 'linear-gradient(135deg, rgba(15,23,42,0.98) 0%, rgba(28,25,58,0.98) 100%)', border: '1px solid rgba(99,102,241,0.15)' }}>
            
            {/* AI Avatar / Animation Side */}
            <div className="flex-shrink-0 relative">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center relative z-10 shadow-2xl overflow-hidden group" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(15,23,42,0.9) 100%)', border: '1px solid rgba(99,102,241,0.3)' }}>
                {/* Scanner line effect — blue AI pulse */}
                <div className="absolute inset-0 w-full animate-[spin_3s_linear_infinite]" style={{ background: 'linear-gradient(to bottom, transparent, rgba(99,102,241,0.5), transparent)', height: '40px' }}></div>
                <Bot className="w-16 h-16 relative z-10" style={{ color: '#818CF8', filter: 'drop-shadow(0 0 15px rgba(99,102,241,0.8))' }} />
              </div>
              
              {/* Floating connection lines */}
              <svg className="absolute top-1/2 left-full w-full h-full -translate-y-1/2 hidden lg:block overflow-visible" style={{ minWidth: '100px' }}>
                <path d="M 0 0 C 40 0, 60 40, 100 0" stroke="url(#gradient)" strokeWidth="2" fill="none" strokeDasharray="4 4" className="animate-[dash_20s_linear_infinite]" />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FF6A00" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#A855F7" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Content Side */}
            <div className="flex-1 w-full">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide flex items-center gap-1.5" style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.3)', color: '#818CF8' }}>
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#818CF8' }}></span>
                  AI Analytics Active
                </span>
              </div>
              
              <h3 className="text-3xl font-outfit font-bold text-white mb-6">
                Smart Route Insights
              </h3>
              
              <div className="relative mb-8 p-6 rounded-2xl" style={{ background: 'rgba(99,102,241,0.07)', border: '1px solid rgba(99,102,241,0.18)' }}>
                <div className="absolute -left-3 -top-3 text-4xl text-[#FF6A00]/20 font-serif">"</div>
                <p className="text-slate-300 text-lg md:text-xl leading-relaxed italic relative z-10">
                  Our algorithm recommends the <span className="text-white font-bold not-italic" style={{ borderBottom: '1px solid #818CF8' }}>Penske 16ft truck</span> because it offers the lowest base rate and a 20% better mileage cost advantage for your specific 1,200-mile cross-country route.
                </p>
                <div className="absolute -right-3 -bottom-5 text-4xl text-[#FF6A00]/20 font-serif">"</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: Route, title: 'Fuel Estimate', value: '$345', diff: '+ High efficiency' },
                  { icon: TrendingDown, title: 'Price Trend', value: 'Dropping', diff: 'Book now' },
                  { icon: ShieldCheck, title: 'Right Size', value: '98%', diff: 'Match for 2BR' }
                ].map((stat, i) => (
                  <div key={i} className="p-4 flex flex-col justify-center transition-transform hover:-translate-y-1 rounded-2xl" style={{ background: 'rgba(99,102,241,0.07)', border: '1px solid rgba(99,102,241,0.15)' }}>
                    <div className="flex items-center gap-2 mb-2">
                      <stat.icon size={16} style={{ color: '#818CF8' }} />
                      <span className="text-sm text-slate-400 font-medium">{stat.title}</span>
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="text-2xl font-bold text-white tracking-tight">{stat.value}</span>
                      <span className="text-xs text-emerald-400 font-medium">{stat.diff}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIPriceAnalysis;
