import React from 'react';
import { motion } from 'framer-motion';
import { FileCheck, Grid, ShieldCheck, Tag, TrendingUp, Star } from 'lucide-react';
import fleetImg from '../assets/fleet_trucks.png';

const features = [
  {
    title: 'Instant Online Booking',
    desc: 'Book in under 60 seconds. No paperwork, no calls, no hidden fees — ever.',
    icon: FileCheck,
    color: '#3B82F6',
    bg: 'rgba(59,130,246,0.08)',
  },
  {
    title: 'Massive Fleet Selection',
    desc: 'Cargo vans to 30-ton semi trucks. We have the right vehicle for every job.',
    icon: Grid,
    color: '#8B5CF6',
    bg: 'rgba(139,92,246,0.08)',
  },
  {
    title: 'Best Price Guaranteed',
    desc: 'Real-time price comparison from 100+ providers. Always the lowest rate.',
    icon: TrendingUp,
    color: '#FF6A00',
    bg: 'rgba(255,106,0,0.08)',
  },
  {
    title: '5-Star Verified Drivers',
    desc: 'All drivers are background-checked, rated, and insured for your peace of mind.',
    icon: Star,
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.08)',
  },
  {
    title: 'Fully Insured Cargo',
    desc: 'Every shipment is covered with comprehensive cargo insurance up to ₹10L.',
    icon: ShieldCheck,
    color: '#10B981',
    bg: 'rgba(16,185,129,0.08)',
  },
  {
    title: 'Zero Hidden Charges',
    desc: 'Transparent pricing, live invoices, and instant digital receipts every time.',
    icon: Tag,
    color: '#EC4899',
    bg: 'rgba(236,72,153,0.08)',
  },
];

const Features = () => {
  return (
    <section className="relative py-28 overflow-hidden" style={{ background: 'linear-gradient(180deg, #0A0F1D 0%, #080C18 100%)' }}>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,106,0,0.04) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4" style={{ background: 'rgba(255,106,0,0.1)', border: '1px solid rgba(255,106,0,0.3)', color: '#FF6A00' }}>
            Why DityTruck
          </span>
          <h2 className="text-4xl md:text-5xl font-outfit font-black text-white mb-4">
            Built for <span style={{ background: 'linear-gradient(135deg, #FF6A00, #FF9A00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Modern Logistics</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We've re-engineered truck booking from the ground up — faster, smarter, and more affordable.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative p-7 rounded-3xl transition-all duration-300 cursor-default"
              style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(255,255,255,0.05)' }}
              onMouseEnter={e => {
                e.currentTarget.style.background = feature.bg;
                e.currentTarget.style.borderColor = `${feature.color}30`;
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = `0 20px 60px ${feature.color}10`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(15,23,42,0.6)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110" style={{ background: feature.bg, border: `1px solid ${feature.color}20` }}>
                <feature.icon size={22} style={{ color: feature.color }} />
              </div>
              <h3 className="text-xl font-outfit font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Choose & Save Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(255,106,0,0.08) 0%, rgba(15,23,42,0.8) 100%)', border: '1px solid rgba(255,106,0,0.15)' }}
        >
          <div className="grid md:grid-cols-2 gap-0 items-center">
            {/* Left: Text Content */}
            <div className="p-10 lg:p-14 relative z-10">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4" style={{ background: 'rgba(255,106,0,0.1)', color: '#FF6A00', border: '1px solid rgba(255,106,0,0.2)' }}>
                Save More
              </span>
              <h2 className="text-3xl md:text-4xl font-outfit font-black text-white mb-4">
                Choose Your Truck,<br />
                <span style={{ background: 'linear-gradient(135deg, #FF6A00, #FF9A00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Save Big</span>
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Our real-time comparison engine finds you incredible deals from 100+ providers. The right truck at the right price, every time.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  { icon: ShieldCheck, text: 'No Insurance Required', color: '#10B981' },
                  { icon: Tag, text: 'Complete Price Transparency', color: '#FF6A00' },
                  { icon: TrendingUp, text: 'Dynamic Rate Comparison', color: '#3B82F6' },
                ].map(({ icon: Icon, text, color }) => (
                  <div key={text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${color}15` }}>
                      <Icon size={16} style={{ color }} />
                    </div>
                    <span className="text-white font-medium text-sm">{text}</span>
                  </div>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="px-8 py-4 rounded-2xl font-bold text-white text-sm"
                style={{ background: 'linear-gradient(135deg, #FF6A00, #FF9A00)', boxShadow: '0 0 25px rgba(255,106,0,0.35)' }}
              >
                Compare Rates Now →
              </motion.button>
            </div>

            {/* Right: Fleet Image */}
            <div className="relative h-80 md:h-full overflow-hidden" style={{ minHeight: '320px' }}>
              <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(270deg, transparent 60%, rgba(10,15,29,0.9) 100%)' }} />
              <img
                src={fleetImg}
                alt="Our truck fleet"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
