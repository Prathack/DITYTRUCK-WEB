import React from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

const Subscription = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-primary-orange rounded-[64px] p-12 lg:p-24 relative overflow-hidden shadow-[0_40px_100px_rgba(255,107,0,0.3)]"
                >
                    {/* High-end Decor */}
                    <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[150%] bg-white/10 blur-[80px] rotate-12"></div>
                    <div className="absolute bottom-[-50%] left-[-10%] w-96 h-96 bg-navy/10 blur-[100px] rounded-full"></div>

                    <div className="relative z-10 grid lg:grid-cols-12 gap-16 items-center">
                        <div className="lg:col-span-7 space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white text-xs font-black uppercase tracking-[0.2em]">
                                <CheckCircle2 size={16} /> Exclusive Updates
                            </div>
                            <h2 className="text-5xl lg:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tighter">
                                Scale Your Logistics <br /> Experience Today
                            </h2>
                            <p className="text-white/80 text-2xl font-medium max-w-xl leading-relaxed">
                                Join 10,000+ happy customers who move better with DityTruck. Get the latest tech updates and deals.
                            </p>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="space-y-6">
                                <div className="flex bg-white p-3 rounded-[32px] shadow-2xl items-center border-4 border-white/20 group focus-within:border-white transition-all">
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="flex-1 px-6 py-4 bg-transparent border-none focus:ring-0 text-navy font-black text-xl placeholder:text-slate-300 outline-none"
                                    />
                                    <button className="bg-navy text-white px-10 py-3 rounded-[24px] font-black text-lg hover:bg-slate-800 transition-all flex items-center gap-2 active:scale-95">
                                        Join Now <Send size={20} />
                                    </button>
                                </div>
                                <div className="flex items-center gap-4 text-white/60 font-bold ml-4">
                                    <div className="flex -space-x-2">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="w-8 h-8 rounded-full border-2 border-primary-orange bg-slate-200 overflow-hidden">
                                                <img src={`https://i.pravatar.cc/50?img=${i + 40}`} alt="u" />
                                            </div>
                                        ))}
                                    </div>
                                    <span className="text-sm">Join 12,000+ others already subscribed.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Subscription;
