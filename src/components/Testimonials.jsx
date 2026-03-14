import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
    const [current, setCurrent] = useState(0);

    const testimonials = [
        {
            name: 'Michael Brown',
            role: 'Business Owner',
            text: "Our trip was absolutely amazing! The truck was in perfect condition and the booking process was seamless. DityTruck saved us hours of comparison time.",
            rating: 5,
            image: 'https://i.pravatar.cc/150?img=33'
        },
        {
            name: 'Jack Wills',
            role: 'Architect',
            text: "We had an unforgettable experience. The support team at the Concierge's Desk was incredibly helpful when we needed to extend our rental mid-trip.",
            rating: 5,
            image: 'https://i.pravatar.cc/150?img=12'
        },
        {
            name: 'Jane Smith',
            role: 'Real Estate Agent',
            text: "Our journey was simply remarkable. Reliable, affordable, and professional. I've recommended DityTruck to all my clients for their moving needs.",
            rating: 5,
            image: 'https://i.pravatar.cc/150?img=44'
        }
    ];

    const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
    const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section className="py-32 bg-navy relative overflow-hidden">
            {/* Premium Background Elements */}
            <div className="absolute top-0 right-0 w-[60%] h-full bg-primary-orange/5 rounded-l-[200px] -z-0"></div>
            <div className="absolute top-[20%] left-[-10%] w-96 h-96 bg-primary-orange/10 blur-[150px] rounded-full"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-10"
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <span className="w-8 h-1 bg-primary-orange rounded-full"></span>
                                <span className="text-primary-orange font-black uppercase tracking-[0.3em] text-xs">Customer Love</span>
                            </div>
                            <h2 className="text-6xl lg:text-7xl font-black text-white leading-tight">
                                What Our <br />
                                <span className="text-primary-orange italic">Clients</span> Say
                            </h2>
                        </div>

                        <p className="text-slate-400 text-2xl font-medium max-w-md leading-relaxed">
                            Don't just take our word for it. Join the elite group of movers who transformed their logistics.
                        </p>

                        <div className="flex gap-4 pt-10">
                            <button
                                onClick={prev}
                                className="w-16 h-16 rounded-3xl border-2 border-slate-700 flex items-center justify-center text-white hover:bg-white hover:text-navy hover:border-white transition-all active:scale-90"
                            >
                                <ChevronLeft size={28} />
                            </button>
                            <button
                                onClick={next}
                                className="w-16 h-16 rounded-3xl bg-primary-orange flex items-center justify-center text-white shadow-xl shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-1 transition-all active:scale-90"
                            >
                                <ChevronRight size={28} />
                            </button>
                        </div>
                    </motion.div>

                    <div className="relative h-[550px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current}
                                initial={{ opacity: 0, scale: 0.9, x: 50 }}
                                animate={{ opacity: 1, scale: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.9, x: -50 }}
                                transition={{ duration: 0.6, ease: "circOut" }}
                                className="absolute inset-0"
                            >
                                <div className="glass-dark p-16 rounded-[64px] h-full flex flex-col justify-between shadow-3xl">
                                    <div className="space-y-10">
                                        <div className="flex gap-1">
                                            {[1, 2, 3, 4, 5].map((s) => (
                                                <Star key={s} size={20} className="fill-primary-orange text-primary-orange" />
                                            ))}
                                        </div>
                                        <Quote className="text-primary-orange/30 absolute top-12 right-12" size={80} />
                                        <p className="text-3xl lg:text-4xl font-bold text-white leading-[1.3] italic tracking-tight relative z-10 font-outfit">
                                            "{testimonials[current].text}"
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-6 mt-12 pt-12 border-t border-white/10">
                                        <div className="w-20 h-20 rounded-3xl overflow-hidden shadow-2xl border-2 border-primary-orange rotate-3">
                                            <img src={testimonials[current].image} alt={testimonials[current].name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <h4 className="text-2xl font-black text-white font-outfit">{testimonials[current].name}</h4>
                                            <p className="text-primary-orange font-bold uppercase tracking-[0.2em] text-xs mt-1 font-inter">{testimonials[current].role}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
