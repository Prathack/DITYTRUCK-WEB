import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, TrendingUp } from 'lucide-react';
import routeMapImg from '../assets/route_map.png';

const routes = [
  { from: 'New York', to: 'Los Angeles', distance: '2,800 mi', time: '41h', price: '$1,499', live: true },
  { from: 'Chicago', to: 'Dallas', distance: '920 mi', time: '14h', price: '$649', live: true },
  { from: 'Houston', to: 'Miami', distance: '1,190 mi', time: '17h', price: '$799', live: false },
  { from: 'Seattle', to: 'San Francisco', distance: '810 mi', time: '13h', price: '$599', live: true },
  { from: 'Atlanta', to: 'Washington DC', distance: '640 mi', time: '10h', price: '$479', live: false },
  { from: 'Phoenix', to: 'Denver', distance: '600 mi', time: '9h', price: '$449', live: true },
];

const RoutesSection = () => {
  return (
    <section id="routes" className="relative py-28 overflow-hidden" style={{ background: 'linear-gradient(180deg, #080C18 0%, #0A0F1D 100%)' }}>

      {/* Decorative blobs */}
      <div className="absolute left-0 top-1/4 w-72 h-72 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,106,0,0.05) 0%, transparent 70%)' }} />
      <div className="absolute right-0 bottom-1/4 w-72 h-72 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4" style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', color: '#60A5FA' }}>
            Live Routes
          </span>
          <h2 className="text-4xl md:text-5xl font-outfit font-black text-white mb-4">
            Nationwide <span style={{ background: 'linear-gradient(135deg, #FF6A00, #FF9A00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Route Network</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Real-time truck availability on 200+ routes coast to coast — with live pricing and instant booking.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT: Route Map Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden" style={{ border: '1px solid rgba(255,106,0,0.15)' }}>
              <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(135deg, rgba(10,15,29,0.3) 0%, transparent 60%, rgba(10,15,29,0.5) 100%)' }} />
              <img
                src={routeMapImg}
                alt="DityTruck US Route Network"
                className="w-full object-cover"
                style={{ height: '420px', objectPosition: 'center' }}
              />
              {/* Overlay stats */}
              <div className="absolute bottom-4 left-4 right-4 z-20 grid grid-cols-3 gap-3">
                {[
                  { value: '200+', label: 'Routes' },
                  { value: '48', label: 'States' },
                  { value: '2hr', label: 'Pickup' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center py-3 px-2 rounded-2xl" style={{ background: 'rgba(10,15,29,0.85)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,106,0,0.2)' }}>
                    <div className="text-xl font-black font-outfit" style={{ color: '#FF6A00' }}>{stat.value}</div>
                    <div className="text-xs text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Routes List */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-3"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-outfit font-bold text-white">Top US Routes</h3>
              <button className="text-sm font-medium flex items-center gap-1" style={{ color: '#FF6A00' }}>
                View All <TrendingUp size={14} />
              </button>
            </div>

            {routes.map((route, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all duration-300"
                style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(255,255,255,0.05)' }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(255,106,0,0.06)';
                  e.currentTarget.style.borderColor = 'rgba(255,106,0,0.2)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(15,23,42,0.6)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(255,106,0,0.1)' }}>
                    <MapPin size={16} style={{ color: '#FF6A00' }} />
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm flex items-center gap-2 flex-wrap">
                      {route.from}
                      <span className="text-slate-600">→</span>
                      {route.to}
                      {route.live && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: 'rgba(16,185,129,0.1)', color: '#10B981', border: '1px solid rgba(16,185,129,0.2)' }}>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Live
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                      <span>{route.distance}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1"><Clock size={10} /> {route.time}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-black text-base" style={{ color: '#FF6A00' }}>{route.price}</div>
                  <div className="text-xs text-slate-500">from</div>
                </div>
              </motion.div>
            ))}

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RoutesSection;
