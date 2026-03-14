import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Truck, Package, Weight, ArrowRight } from 'lucide-react';
import fleetImg from '../assets/fleet_trucks.png';

const trucks = [
  {
    id: 1,
    name: 'Cargo Van',
    subtitle: 'Small City Moves',
    capacity: '1,000 lbs',
    dimensions: '8 × 5 × 5 ft',
    price: '$79',
    priceNote: '/day',
    ideal: 'Apartments, Documents',
    tag: 'City',
    tagColor: '#3B82F6',
    gradient: 'linear-gradient(135deg, #0f2040 0%, #0a1628 100%)',
  },
  {
    id: 2,
    name: 'Box Truck 16ft',
    subtitle: 'Medium Loads',
    capacity: '5,000 lbs',
    dimensions: '16 × 7 × 7 ft',
    price: '$149',
    priceNote: '/day',
    ideal: 'Home & Office Moves',
    tag: 'Popular',
    tagColor: '#FF6A00',
    gradient: 'linear-gradient(135deg, #3d1a00 0%, #1a0a00 100%)',
  },
  {
    id: 3,
    name: 'Flatbed 24ft',
    subtitle: 'Heavy Equipment',
    capacity: '12,000 lbs',
    dimensions: '24 × 8 × Open',
    price: '$249',
    priceNote: '/day',
    ideal: 'Machinery, Lumber',
    tag: 'Industrial',
    tagColor: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #1a0a3d 0%, #0a0520 100%)',
  },
  {
    id: 4,
    name: '18-Wheeler Semi',
    subtitle: 'Cross-Country Freight',
    capacity: '40,000 lbs',
    dimensions: '53 × 8.5 × 9 ft',
    price: '$599',
    priceNote: '/day',
    ideal: 'Bulk & Long Haul',
    tag: 'Enterprise',
    tagColor: '#10B981',
    gradient: 'linear-gradient(135deg, #0a2a1a 0%, #051008 100%)',
  },
];

const FleetShowcase = () => {
  const [selected, setSelected] = useState(2);

  return (
    <section id="fleet" className="relative py-24 overflow-hidden" style={{ background: 'linear-gradient(180deg, #0A0F1D 0%, #080C18 100%)' }}>
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(255,106,0,0.04) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4" style={{ background: 'rgba(255,106,0,0.1)', border: '1px solid rgba(255,106,0,0.3)', color: '#FF6A00' }}>
            Our Fleet
          </span>
          <h2 className="text-4xl md:text-5xl font-outfit font-black text-white mb-3">
            Pick Your <span style={{ background: 'linear-gradient(135deg, #FF6A00, #FF9A00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Truck</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-base">
            From city cargo vans to 53-ft semi trailers — every load covered across the US.
          </p>
        </motion.div>

        {/* Fleet Image Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden mb-10 border"
          style={{ border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(135deg, rgba(10,15,29,0.7) 0%, rgba(10,15,29,0.15) 60%, rgba(10,15,29,0.85) 100%)' }} />
          <img src={fleetImg} alt="DityTruck Full Fleet" className="w-full object-cover" style={{ height: '240px', objectPosition: 'center' }} />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center">
            <p className="text-white font-outfit font-bold text-xl tracking-tight">500+ Trucks. Nationwide.</p>
            <p className="text-slate-400 text-sm mt-1">Available 24/7 · Insured · GPS Tracked</p>
          </div>
        </motion.div>

        {/* Truck Cards — compact 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {trucks.map((truck, i) => {
            const isSelected = selected === truck.id;
            return (
              <motion.div
                key={truck.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                onClick={() => setSelected(truck.id)}
                className="relative rounded-2xl p-5 cursor-pointer transition-all duration-300 select-none"
                style={{
                  background: isSelected ? truck.gradient : 'rgba(15,23,42,0.5)',
                  border: `1px solid ${isSelected ? truck.tagColor + '50' : 'rgba(255,255,255,0.05)'}`,
                  boxShadow: isSelected ? `0 8px 32px ${truck.tagColor}18` : 'none',
                  transform: isSelected ? 'translateY(-4px)' : 'translateY(0)',
                }}
              >
                {/* Tag chip */}
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: `${truck.tagColor}18`, color: truck.tagColor, border: `1px solid ${truck.tagColor}30` }}>
                  {truck.tag}
                </span>

                {/* Icon */}
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `${truck.tagColor}15` }}>
                  <Truck size={18} style={{ color: truck.tagColor }} />
                </div>

                {/* Title */}
                <h3 className="text-base font-outfit font-bold text-white leading-tight">{truck.name}</h3>
                <p className="text-slate-500 text-xs mt-0.5 mb-3">{truck.subtitle}</p>

                {/* Specs row */}
                <div className="flex gap-3 mb-4">
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Weight size={11} style={{ color: truck.tagColor }} />
                    {truck.capacity}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Package size={11} style={{ color: truck.tagColor }} />
                    {truck.dimensions}
                  </div>
                </div>

                {/* Price only — no book button */}
                <div className="pt-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  <div>
                    <span className="text-lg font-black font-outfit" style={{ color: truck.tagColor }}>{truck.price}</span>
                    <span className="text-slate-500 text-xs ml-1">{truck.priceNote}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>


      </div>
    </section>
  );
};

export default FleetShowcase;
