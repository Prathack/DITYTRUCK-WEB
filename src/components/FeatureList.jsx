import React from 'react';
import { motion } from 'framer-motion';
import { Search, ShieldCheck, CreditCard, LayoutGrid, Zap, Sparkles } from 'lucide-react';

const FeatureList = () => {
    const features = [
        { title: 'Instant Price Comparison', icon: <Search size={28} />, bg: 'bg-orange-50', text: 'text-primary-orange' },
        { title: 'No Insurance Required', icon: <ShieldCheck size={28} />, bg: 'bg-emerald-50', text: 'text-emerald' },
        { title: 'Price Transparency', icon: <CreditCard size={28} />, bg: 'bg-blue-50', text: 'text-blue-600' },
        { title: 'Multiple Truck Options', icon: <LayoutGrid size={28} />, bg: 'bg-purple-50', text: 'text-purple-600' },
        { title: 'Smart AI Booking', icon: <Zap size={28} />, bg: 'bg-amber-50', text: 'text-amber-600' },
    ];

    return (
        <section className="py-32 bg-white flex items-center justify-center overflow-x-hidden">
            <div className="max-w-7xl mx-auto px-6 w-full">
                <div className="text-center mb-24 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-slate-500 text-xs font-black uppercase tracking-[0.2em]"
                    >
                        <Sparkles size={16} /> The Dity Difference
                    </motion.div>
                    <h2 className="text-5xl lg:text-7xl font-black text-navy tracking-tight leading-tight uppercase">
                        Built for <span className="text-primary-orange">Performance</span>
                    </h2>
                    <div className="w-24 h-2 bg-primary-orange mx-auto rounded-full"></div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.4 }}
                            className="group relative"
                        >
                            <div className="flex items-center gap-6 glass p-6 lg:p-10 rounded-[40px] card-hover cursor-default">
                                <div className={`w-16 h-16 ${feature.bg} ${feature.text} rounded-3xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500`}>
                                    {feature.icon}
                                </div>
                                <span className="text-xl font-black text-navy whitespace-nowrap tracking-tight leading-none uppercase font-outfit">
                                    {feature.title}
                                </span>
                                <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-primary-orange transition-colors"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeatureList;
