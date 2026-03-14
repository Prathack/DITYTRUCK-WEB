import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock, Mail, ArrowRight, Star, Shield, Zap } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import heroTruck from '../assets/hero_truck.png';

const HeroNew = () => {
  const navigate = useNavigate();
  const [returnSame, setReturnSame] = useState(true);
  const [currentWord, setCurrentWord] = useState(0);
  const words = ['Fastest', 'Smartest', 'Cheapest', 'Safest'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { value: '50K+', label: 'Active Clients' },
    { value: '200+', label: 'Cities Covered' },
    { value: '4.9★', label: 'Average Rating' },
    { value: '99%', label: 'On-Time Delivery' },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden flex flex-col" style={{ background: 'linear-gradient(135deg, #0A0F1D 0%, #0F172A 50%, #0A0F1D 100%)' }}>
      
      {/* Ambient background blobs */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,106,0,0.08) 0%, transparent 70%)', transform: 'translate(-30%, -30%)' }} />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,106,0,0.06) 0%, transparent 70%)', transform: 'translate(30%, 30%)' }} />
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center pt-24 pb-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* LEFT — Text + Booking */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase" style={{ background: 'rgba(255,106,0,0.1)', border: '1px solid rgba(255,106,0,0.25)', color: '#FF6A00' }}>
                <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-ping inline-block" />
                Trusted by 50,000+ Businesses
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-outfit font-black leading-[1.0] tracking-tight text-white">
                The{' '}
                <span className="relative inline-block overflow-hidden" style={{ height: '1.1em', verticalAlign: 'bottom' }}>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentWord}
                      initial={{ y: 60, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -60, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="inline-block"
                      style={{ background: 'linear-gradient(135deg, #FF6A00, #FF9A00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                    >
                      {words[currentWord]}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <br />
                Truck Booking <br />
                <span className="text-slate-400">Platform</span>
              </h1>
              <p className="mt-5 text-lg text-slate-400 max-w-lg leading-relaxed font-inter">
                Compare prices from hundreds of truck providers in real-time. Book instantly with zero hidden fees.
              </p>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              {[
                { icon: Shield, text: 'Fully Insured' },
                { icon: Zap, text: 'Instant Booking' },
                { icon: Star, text: '4.9/5 Rating' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-slate-300">
                  <Icon size={15} style={{ color: '#FF6A00' }} />
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                className="group px-8 py-4 rounded-2xl font-bold text-white text-base flex items-center justify-center gap-3 transition-all duration-300"
                style={{ background: 'linear-gradient(135deg, #FF6A00, #FF9A00)', boxShadow: '0 0 30px rgba(255,106,0,0.4)' }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 50px rgba(255,106,0,0.6)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 30px rgba(255,106,0,0.4)'}
                onClick={() => navigate('/booking')}
              >
                Get Free Quote
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 rounded-2xl font-bold text-white text-base border transition-all duration-300 hover:bg-white/10" style={{ border: '1px solid rgba(255,255,255,0.15)' }}>
                View Fleet →
              </button>
            </motion.div>
          </div>

          {/* RIGHT — Truck Image */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Glow behind truck */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(255,106,0,0.25) 0%, transparent 70%)', transform: 'scale(1.2)' }} />
            
            <motion.img
              src={heroTruck}
              alt="DityTruck flagship freight truck"
              className="relative z-10 w-full object-contain drop-shadow-2xl"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ filter: 'drop-shadow(0 30px 60px rgba(255,106,0,0.2))' }}
            />

            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              className="absolute top-6 -left-4 z-20 px-4 py-3 rounded-2xl text-sm font-semibold shadow-2xl"
              style={{ background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(255,106,0,0.3)', backdropFilter: 'blur(20px)', color: 'white' }}
            >
              <div className="text-xs text-slate-400 mb-1">Current Booking</div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span style={{ color: '#FF6A00' }}>Chicago  → Dallas</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">ETA: 14h 30m</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
              className="absolute bottom-12 -right-4 z-20 px-4 py-3 rounded-2xl text-sm shadow-2xl"
              style={{ background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)', color: 'white' }}
            >
              <div className="text-2xl font-black" style={{ color: '#FF6A00' }}>$649</div>
              <div className="text-xs text-slate-400">Best price guaranteed</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative z-10 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(15,23,42,0.5)', backdropFilter: 'blur(20px)' }}>
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl font-outfit font-black" style={{ color: '#FF6A00' }}>{stat.value}</div>
              <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <div className="w-6 h-10 rounded-full border-2 border-slate-600 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#FF6A00' }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroNew;
