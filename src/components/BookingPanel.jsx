import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, MapPin, Calendar, Clock, Mail, CheckCircle, Navigation } from 'lucide-react';

const BookingPanel = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [returnSameLocation, setReturnSameLocation] = useState(true);

  const handleGetRates = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Route to next section or show success
    }, 2500);
  };

  return (
    <section className="relative z-30 w-full max-w-5xl mx-auto px-6 mt-10 pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="glass-dark rounded-3xl p-8 md:p-10 border border-slate-700/50 shadow-2xl relative overflow-hidden"
      >
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6A00] opacity-10 blur-[80px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-500 opacity-10 blur-[80px] rounded-full pointer-events-none"></div>

        <div className="flex items-center gap-4 mb-8 border-b border-slate-700 pb-6 relative z-10">
          <div className="w-12 h-12 rounded-xl orange-gradient flex items-center justify-center shadow-lg shadow-[#FF6A00]/20">
            <Truck className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-outfit font-bold text-white">Smart Booking Panel</h2>
            <p className="text-slate-400 text-sm">Find the best truck for your move instantly</p>
          </div>
        </div>

        <form onSubmit={handleGetRates} className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Pickup Location */}
          <div className="col-span-1 lg:col-span-2 relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <MapPin className="text-[#FF6A00] group-focus-within:animate-bounce" size={20} />
            </div>
            <input 
              type="text" 
              id="pickup"
              className="block w-full pl-12 pr-4 py-4 glass-panel bg-white/5 border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-all peer rounded-xl text-lg"
              placeholder=" "
              required
            />
            <label htmlFor="pickup" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-[#FF6A00] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-10">
              Pick Up Location (City, State, Zipcode)
            </label>
          </div>

          {/* Toggle Return Location */}
          <div className="col-span-1 flex items-center justify-end md:justify-start lg:justify-end px-2">
            <label className="flex items-center cursor-pointer gap-3 group">
              <span className="text-slate-300 text-sm group-hover:text-white transition-colors">Return to same location?</span>
              <div className="relative">
                <input 
                  type="checkbox" 
                  className="sr-only" 
                  checked={returnSameLocation}
                  onChange={() => setReturnSameLocation(!returnSameLocation)}
                />
                <div className={`block w-14 h-8 rounded-full transition-colors ${returnSameLocation ? 'bg-[#FF6A00]' : 'glass-panel border-slate-600'}`}></div>
                <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${returnSameLocation ? 'transform translate-x-6' : ''}`}></div>
              </div>
            </label>
          </div>

          {/* Drop Off Location (Conditional) */}
          <AnimatePresence>
            {!returnSameLocation && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="col-span-1 md:col-span-2 lg:col-span-3 relative group overflow-hidden"
              >
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Navigation className="text-[#FF6A00]" size={20} />
                </div>
                <input 
                  type="text" 
                  id="dropoff"
                  className="block w-full pl-12 pr-4 py-4 glass-panel bg-white/5 border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-all peer rounded-xl text-lg"
                  placeholder=" "
                  required={!returnSameLocation}
                />
                <label htmlFor="dropoff" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-[#FF6A00] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-10">
                  Drop Off Location (City, State, Zipcode)
                </label>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pickup Date */}
          <div className="col-span-1 relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Calendar className="text-slate-400 group-focus-within:text-[#FF6A00]" size={20} />
            </div>
            <input 
              type="date" 
              className="block w-full pl-12 pr-4 py-4 glass-panel bg-white/5 border-slate-700 text-white focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-all rounded-xl format-date"
              required
            />
          </div>

          {/* Pickup Time */}
          <div className="col-span-1 relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Clock className="text-slate-400 group-focus-within:text-[#FF6A00]" size={20} />
            </div>
            <select defaultValue="" className="block w-full pl-12 pr-4 py-4 glass-panel bg-white/5 border-slate-700 text-slate-300 focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-all rounded-xl appearance-none">
              <option value="" disabled>Select Time</option>
              <option value="morning">Morning (8AM - 12PM)</option>
              <option value="afternoon">Afternoon (12PM - 4PM)</option>
              <option value="evening">Evening (4PM - 8PM)</option>
            </select>
            {/* Custom dropdown chevron */}
            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>

          {/* Email */}
          <div className="col-span-1 relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail className="text-slate-400 group-focus-within:text-[#FF6A00]" size={20} />
            </div>
            <input 
              type="email" 
              id="email"
              className="block w-full pl-12 pr-4 py-4 glass-panel bg-white/5 border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-all peer rounded-xl"
              placeholder=" "
              required
            />
            <label htmlFor="email" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-[#FF6A00] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-10">
              Email Address
            </label>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col md:flex-row items-center justify-between gap-6 mt-4">
            {/* Terms Checkbox */}
            <label className="flex items-start gap-3 cursor-pointer group w-full md:w-auto">
              <div className="relative flex items-center mt-1">
                <input type="checkbox" className="w-5 h-5 rounded border-slate-600 bg-white/5 checked:bg-[#FF6A00] checked:border-[#FF6A00] focus:ring-[#FF6A00] focus:ring-offset-slate-900 transition-all cursor-pointer appearance-none peer" required />
                <CheckCircle className="absolute inset-0 text-white w-5 h-5 opacity-0 peer-checked:opacity-100 pointer-events-none scale-50 peer-checked:scale-100 transition-all p-0.5" />
              </div>
              <span className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors">
                I agree to the <a href="#" className="text-[#FF6A00] hover:underline">Terms & Conditions</a> and <a href="#" className="text-[#FF6A00] hover:underline">Privacy Policy</a>
              </span>
            </label>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full md:w-auto px-10 py-4 rounded-xl orange-gradient text-white font-bold text-lg hover:shadow-[0_0_25px_rgba(255,106,0,0.6)] transition-all flex items-center justify-center gap-3 group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
              <span className="relative z-10">{isLoading ? 'Analyzing Rates...' : 'Get Rates'}</span>
              {!isLoading ? (
                <svg className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              ) : (
                <Truck className="w-5 h-5 relative z-10 animate-pulse text-white" />
              )}
            </button>
          </div>

        </form>
      </motion.div>
    </section>
  );
};

export default BookingPanel;
