import React from 'react';
import { motion } from 'framer-motion';
import truckImg from '../assets/truck.png';
import { ArrowRight, Star, ShieldCheck } from 'lucide-react';

const ChooseAndSave = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
                {/* Left Side: Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <div className="space-y-4">
                        <h2 className="text-5xl lg:text-7xl font-black text-navy leading-[1.1] tracking-tighter font-outfit">
                            Choose the truck that <br />
                            <span className="text-primary-orange italic leading-normal">fits your needs</span>
                        </h2>
                        <p className="text-2xl text-slate-400 font-medium leading-relaxed max-w-xl font-inter">
                            Flexible options, transparent pricing, and no hidden fees. Scale your move with ease.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {[
                            { title: 'Flexible Rentals', icon: '📅' },
                            { title: '24/7 Roadside', icon: '🛠️' },
                            { title: 'Eco-Friendly', icon: '🌿' },
                            { title: 'Insurance Inc.', icon: '🛡️' }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 glass p-6 rounded-[32px] card-hover group">
                                <span className="text-3xl group-hover:scale-125 transition-transform">{item.icon}</span>
                                <span className="font-black text-navy tracking-tight font-outfit uppercase text-xs tracking-[0.1em]">{item.title}</span>
                            </div>
                        ))}
                    </div>

                    <button className="group mt-10 px-10 py-5 bg-navy text-white rounded-2xl font-black text-xl shadow-2xl shadow-navy/20 hover:shadow-navy/40 hover:-translate-y-1 transition-all flex items-center gap-3 font-outfit uppercase tracking-wider">
                        Browse All Trucks
                        <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>

                {/* Right Side: Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="absolute inset-0 bg-primary-orange/20 blur-[100px] rounded-full scale-150 -z-10 animate-pulse"></div>
                    <motion.img
                        animate={{ rotate: [0, 2, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        src={truckImg}
                        alt="Truck Fleet"
                        className="w-full relative z-10 drop-shadow-[0_40px_60px_rgba(2,6,23,0.1)]"
                    />

                    {/* Floating High-end Badge */}
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                        className="absolute -bottom-10 -left-10 glass p-8 rounded-[40px] z-20 flex flex-col items-center space-y-2"
                    >
                        <div className="w-16 h-16 bg-navy rounded-3xl flex items-center justify-center mb-2">
                            <ShieldCheck className="text-primary-orange" size={32} />
                        </div>
                        <p className="text-3xl font-black text-navy tracking-tighter italic font-outfit">4.9/5</p>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} className="fill-primary-orange text-primary-orange" />)}
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Certified Safe</p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default ChooseAndSave;
