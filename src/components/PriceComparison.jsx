import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Navigation, DollarSign } from 'lucide-react';

const providers = [
  {
    id: 1,
    name: 'Penske',
    logo: 'P',
    color: 'bg-yellow-500',
    type: '16ft Box Truck',
    price: 189.00,
    mileage: '0.59',
    availability: 'Available Today',
    bestValue: true,
  },
  {
    id: 2,
    name: 'Budget',
    logo: 'B',
    color: 'bg-orange-600',
    type: '16ft Box Truck',
    price: 195.00,
    mileage: '0.65',
    availability: 'Available Today',
    bestValue: false,
  },
  {
    id: 3,
    name: 'U-Haul',
    logo: 'U',
    color: 'bg-orange-500',
    type: '15ft Box Truck',
    price: 145.00,
    mileage: '0.99',
    availability: 'Limited Availability',
    bestValue: false,
    cheapest: true,
  },
  {
    id: 4,
    name: 'Enterprise',
    logo: 'E',
    color: 'bg-green-600',
    type: '16ft Box Truck',
    price: 215.00,
    mileage: '0.45',
    availability: 'Available Today',
    bestValue: false,
  },
  {
    id: 5,
    name: 'Home Depot',
    logo: 'H',
    color: 'bg-orange-600',
    type: 'Load N Go',
    price: 129.00,
    mileage: 'Unlimited',
    availability: 'Available in 2 Days',
    bestValue: false,
  }
];

const PriceComparison = () => {
  const [filter, setFilter] = useState('best'); // best, cheapest, distance

  return (
    <section className="relative w-full py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-[#FF6A00] font-semibold tracking-wider text-sm uppercase mb-2 block">Compare & Save</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-4">
              Live Fleet Pricing
            </h2>
            <p className="text-slate-400 text-lg">Compare real-time rates from top rental providers to find the perfect truck for your move.</p>
          </div>
          

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers.map((provider, i) => (
            <motion.div
              key={provider.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative rounded-3xl p-6 transition-all duration-300 ${
                provider.bestValue 
                  ? 'glass-dark border border-[#FF6A00]/50 shadow-[0_0_30px_rgba(255,106,0,0.2)] hover:shadow-[0_0_40px_rgba(255,106,0,0.4)] transform hover:-translate-y-2' 
                  : 'glass-panel border-white/5 hover:border-white/20 transform hover:-translate-y-1'
              }`}
            >
              {provider.bestValue && (
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-[#FF6A00] to-yellow-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1 z-10">
                  <Star size={12} fill="white" /> Best Deal
                </div>
              )}
              
              <div className="flex justify-between items-start mb-6">
                <div className={`w-14 h-14 rounded-2xl ${provider.color} flex items-center justify-center text-white font-bold text-2xl shadow-lg`}>
                  {provider.logo}
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-400 mb-1 font-medium">{provider.name}</p>
                  <p className="text-2xl font-bold text-white font-outfit">${provider.price.toFixed(2)}</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between pb-3 border-b border-slate-700/50">
                  <span className="text-slate-300">Truck Type</span>
                  <span className="text-white font-medium">{provider.type}</span>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-700/50">
                  <span className="text-slate-300">Mileage Rate</span>
                  <span className="text-white font-medium">{provider.mileage === 'Unlimited' ? 'Unlimited' : `$${provider.mileage}/mi`}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Status</span>
                  <span className={`flex items-center gap-1 text-sm font-medium ${provider.availability.includes('Today') ? 'text-emerald-400' : 'text-amber-400'}`}>
                    <Check size={14} />
                    {provider.availability}
                  </span>
                </div>
              </div>


            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PriceComparison;
