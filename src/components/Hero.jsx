import React, { useState } from 'react';
import { MapPin, Calendar, Clock, Mail, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import truckImg from '../assets/truck.png';

const Hero = () => {
    const [returnSame, setReturnSame] = useState(true);

    return (
        <section className="relative min-h-[90vh] lg:min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
            {/* Premium Mesh Gradient Background handled in body/index.css */}
            
            <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-16 items-center">
                {/* Left Side: Content (7 columns) */}
                <div className="lg:col-span-7 space-y-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-5 py-2 glass rounded-full"
                    >
                        <span className="flex h-2 w-2 rounded-full bg-primary-orange animate-ping"></span>
                        <span className="text-xs font-black text-navy tracking-[0.2em] uppercase">Trusted by 50,000+ Businesses</span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                    >
                        <h1 className="text-6xl lg:text-[100px] font-black leading-[0.9] tracking-tighter text-gradient">
                            Your <span className="italic">One-Stop</span> <br />
                            <span className="text-primary-orange relative">
                                Truck Booking
                                <svg className="absolute -bottom-4 left-0 w-full h-4 text-primary-orange/20 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 0 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                                </svg>
                            </span> Hub
                        </h1>
                        <p className="text-xl lg:text-2xl text-slate-500 max-w-xl font-medium leading-relaxed font-inter">
                            Find and compare truck rental prices instantly. Choose the best option for your move in seconds.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-wrap gap-8 items-center"
                    >
                        <button className="px-10 py-5 bg-navy text-white rounded-2xl font-black text-lg shadow-2xl shadow-navy/20 hover:shadow-navy/40 hover:-translate-y-1 transition-all flex items-center gap-3 font-outfit uppercase tracking-wider">
                            Explore Fleet <ArrowRight size={20} />
                        </button>
                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-3"
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-slate-200">
                                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" />
                                    </div>
                                ))}
                                <div className="w-12 h-12 rounded-full border-4 border-white orange-gradient flex items-center justify-center text-white font-bold text-xs">
                                    +12k
                                </div>
                            </div>
                            <p className="text-sm font-bold text-navy uppercase tracking-tight">Verified 5-Star Reviews</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="hidden lg:block pt-10"
                    >
                        <img src={truckImg} alt="DityTruck Hero" className="w-[110%] -translate-x-5 drop-shadow-[0_40px_60px_rgba(2,6,23,0.1)]" />
                    </motion.div>
                </div>

                {/* Right Side: Booking Card (5 columns) */}
                <div className="lg:col-span-5 relative">
                    <div className="absolute inset-0 bg-primary-orange/5 blur-[100px] rounded-full -z-10 animate-pulse"></div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="glass p-10 rounded-[40px] relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-orange/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-primary-orange/10 transition-colors"></div>
                        
                        <div className="space-y-8 relative z-10">
                            <div className="flex items-center justify-between">
                                <h3 className="text-3xl font-black text-navy tracking-tight italic font-outfit">Find Rates</h3>
                                <div className="px-3 py-1 bg-emerald-500/10 text-emerald-600 text-[10px] font-black rounded-lg uppercase tracking-widest border border-emerald-500/20">Live Now</div>
                            </div>

                            <div className="space-y-5">
                                {/* Pickup */}
                                <div className="group space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Pickup Location</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-orange transition-transform group-focus-within:scale-110" size={20} />
                                        <input
                                            type="text"
                                            placeholder="City, State or Zipcode"
                                            className="w-full pl-14 pr-6 py-5 bg-white/50 border-2 border-transparent focus:border-primary-orange/20 focus:bg-white rounded-[24px] outline-none transition-all font-bold text-navy placeholder:text-slate-300 font-inter"
                                        />
                                    </div>
                                </div>

                                {/* Return Toggle */}
                                <div className="flex items-center justify-between px-6 py-5 bg-slate-900/5 group cursor-pointer rounded-[24px] transition-all hover:bg-slate-900/10" onClick={() => setReturnSame(!returnSame)}>
                                    <span className="font-bold text-navy text-sm">Same location return?</span>
                                    <div className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 ${returnSame ? 'bg-primary-orange' : 'bg-slate-300'}`}>
                                        <motion.div
                                            layout
                                            className="w-6 h-6 bg-white rounded-full shadow-sm"
                                        />
                                    </div>
                                </div>

                                {/* Dropoff - Conditional */}
                                <AnimatePresence>
                                    {!returnSame && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="group space-y-2"
                                        >
                                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Dropoff Location</label>
                                            <div className="relative">
                                                <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                                <input
                                                    type="text"
                                                    placeholder="Where to?"
                                                    className="w-full pl-14 pr-6 py-5 bg-white/50 border-2 border-transparent focus:border-primary-orange/20 focus:bg-white rounded-[24px] outline-none transition-all font-bold text-navy placeholder:text-slate-300 font-inter"
                                                />
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* Date & Time Grid */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1 text-center block">Date</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                            <input
                                                type="date"
                                                className="w-full pl-12 pr-4 py-5 bg-white/50 border-2 border-transparent focus:border-primary-orange/20 focus:bg-white rounded-[24px] outline-none transition-all font-bold text-navy text-sm font-inter"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1 text-center block">Time</label>
                                        <div className="relative">
                                            <Clock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                            <select className="w-full pl-12 pr-6 py-5 bg-white/50 border-2 border-transparent focus:border-primary-orange/20 focus:bg-white rounded-[24px] outline-none transition-all font-bold text-navy appearance-none text-sm font-inter">
                                                <option>10:00 AM</option>
                                                <option>12:00 PM</option>
                                                <option>02:00 PM</option>
                                                <option>04:00 PM</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="group space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                        <input
                                            type="email"
                                            placeholder="you@email.com"
                                            className="w-full pl-14 pr-6 py-5 bg-white/50 border-2 border-transparent focus:border-primary-orange/20 focus:bg-white rounded-[24px] outline-none transition-all font-bold text-navy placeholder:text-slate-300 font-inter"
                                        />
                                    </div>
                                </div>

                                <button className="w-full group mt-6 relative py-6 orange-gradient text-white rounded-[32px] font-black text-2xl hover:-translate-y-1 active:scale-95 transition-all overflow-hidden font-outfit uppercase tracking-wider">
                                    <span className="relative z-10">Get Best Rates</span>
                                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                </button>

                                <p className="text-center text-[10px] font-bold text-slate-400 px-6 uppercase tracking-wider leading-relaxed">
                                    By clicking "Get Best Rates" you agree to our <span className="text-navy hover:text-primary-orange cursor-pointer transition-colors underline">Privacy Policy</span> and <span className="text-navy hover:text-primary-orange cursor-pointer transition-colors underline">Terms</span>.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
