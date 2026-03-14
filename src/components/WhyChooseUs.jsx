import React from 'react';
import { MousePointerClick, Truck, DollarSign, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const WhyChooseUs = () => {
    const features = [
        {
            icon: <MousePointerClick className="text-white" size={32} />,
            title: 'Fast & Easy Booking',
            desc: 'Book online in just a few clicks. No long paperwork, no hidden fees. Experience the fastest booking in the industry.',
            color: 'bg-primary-orange shadow-orange-500/30',
            delay: 0
        },
        {
            icon: <Truck className="text-white" size={32} />,
            title: 'Wide Fleet Selection',
            desc: 'Choose from cargo vans to heavy-duty trucks. We have the perfect vehicle for any load size and distance.',
            color: 'bg-navy shadow-navy/20',
            delay: 0.1
        },
        {
            icon: <DollarSign className="text-white" size={32} />,
            title: 'Affordable Rates',
            desc: 'Transparent pricing with no surprises. Compare rates from multiple providers and pick the best deal for your budget.',
            color: 'bg-emerald shadow-emerald/20',
            delay: 0.2
        }
    ];

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-2 mb-4"
                        >
                            <div className="h-0.5 w-12 bg-primary-orange"></div>
                            <span className="text-primary-orange font-black uppercase tracking-widest text-[10px]">Our Excellence</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl lg:text-7xl font-black text-navy leading-[1.1] tracking-tighter"
                        >
                            Why People <br /> <span className="text-primary-orange italic">Trust</span> DityTruck
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-slate-500 max-w-sm mb-2 font-medium leading-relaxed font-inter"
                    >
                        Making your move smooth, stress-free, and incredibly efficient with our world-class platform.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: feature.delay }}
                            className="relative group h-full"
                        >
                            <div className="glass p-12 h-full flex flex-col items-start space-y-8 rounded-[40px] card-hover">
                                <div className={`w-20 h-20 ${feature.color} rounded-[28px] flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:rotate-6`}>
                                    {feature.icon}
                                </div>
                                <div className="space-y-4 flex-1">
                                    <h3 className="text-3xl font-black text-navy group-hover:text-primary-orange transition-colors tracking-tight font-outfit">
                                        {feature.title}
                                    </h3>
                                    <p className="text-slate-500 leading-relaxed font-bold text-lg opacity-80 group-hover:opacity-100 transition-opacity font-inter">
                                        {feature.desc}
                                    </p>
                                </div>
                                <div className="pt-4">
                                    <div className="flex items-center gap-2 font-black text-navy/40 group-hover:text-primary-orange transition-colors cursor-pointer text-sm uppercase tracking-widest">
                                        <span>Learn More</span>
                                        <ArrowRight size={18} />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ArrowRight = ({ size, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
);

export default WhyChooseUs;
