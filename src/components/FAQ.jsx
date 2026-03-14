import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle, ChevronDown } from 'lucide-react';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            q: "What type of trucks do you offer?",
            a: "We offer a comprehensive range including cargo vans, 10ft box trucks, 16ft moving trucks, and 26ft heavy-duty trucks to meet all moving requirements."
        },
        {
            q: "What documents are required to rent a truck?",
            a: "You'll need a valid driver's license, a credit or debit card for the deposit, and proof of address. No special commercial license is required for most of our fleet."
        },
        {
            q: "Is insurance required?",
            a: "Yes, we require all rentals to have basic coverage. You can use your own insurance if it covers commercial rentals, or purchase our safe protection plan."
        },
        {
            q: "What is the minimum age to rent a truck?",
            a: "The minimum age to rent a truck from DityTruck is 18 years old for cargo vans and 21 years old for larger trucks."
        }
    ];

    return (
        <section className="py-32 bg-white relative">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-20 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="w-20 h-20 bg-warm rounded-[32px] flex items-center justify-center mx-auto shadow-lg"
                    >
                        <HelpCircle size={40} className="text-primary-orange" />
                    </motion.div>
                    <h2 className="text-5xl lg:text-7xl font-black text-navy leading-tight">
                        Got <span className="text-primary-orange italic">Questions?</span>
                    </h2>
                    <p className="text-xl text-slate-500 font-medium font-bold">Everything you need to know about DityTruck.</p>
                </div>

                <div className="space-y-6">
                    {faqs.map((faq, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`rounded-[32px] transition-all duration-500 overflow-hidden ${openIndex === idx
                                ? 'bg-navy text-white shadow-2xl shadow-navy/20'
                                : 'bg-slate-50 text-navy hover:bg-slate-100'
                                }`}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                                className="w-full text-left p-8 lg:p-12 flex items-center justify-between group"
                            >
                                <span className="text-2xl font-black leading-tight tracking-tight pr-6">
                                    {faq.q}
                                </span>
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${openIndex === idx ? 'bg-primary-orange text-white rotate-180' : 'bg-white text-navy shadow-md group-hover:bg-primary-orange group-hover:text-white'
                                    }`}>
                                    <ChevronDown size={24} />
                                </div>
                            </button>

                            <AnimatePresence>
                                {openIndex === idx && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.4, ease: "circOut" }}
                                    >
                                        <div className="px-8 lg:px-12 pb-12 text-slate-300 text-xl font-medium leading-relaxed max-w-2xl border-t border-white/5 pt-8">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
