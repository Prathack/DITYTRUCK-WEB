import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Quote, Star } from 'lucide-react';

const TestimonialsFAQ = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const testimonials = [
    {
      name: "Michael Brown",
      role: "Business Owner",
      text: "Our trip was absolutely amazing! The ease of booking a Penske truck and getting it exactly when we needed was a game changer for our new office launch.",
      image: "https://i.pravatar.cc/150?u=a042581f4e29026024d"
    },
    {
      name: "Jane Smith",
      role: "Real Estate Agent",
      text: "Our journey was simply remarkable! Always recommending DityTruck to my clients when they are handling big moves. Transparent pricing goes a long way.",
      image: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
    },
    {
      name: "Jack Wills",
      role: "Architect",
      text: "We had an unforgettable experience on our trip! Relocating my studio equipment required a big box truck and DityTruck found the absolute cheapest rate in town.",
      image: "https://i.pravatar.cc/150?u=a04258114e29026702d"
    }
  ];

  const faqs = [
    {
      question: "What type of trucks do you offer?",
      answer: "We offer a wide range of trucks from top providers, including small cargo vans for local moves, 10ft-15ft box trucks for small apartments, and 16ft-26ft heavy-duty trucks for larger homes and commercial needs."
    },
    {
      question: "What documents are required to rent a truck?",
      answer: "You typically need a valid driver's license, a major credit card in your name for the deposit, and proof of insurance if you decline the rental company's coverage."
    },
    {
      question: "Is insurance required?",
      answer: "While personal auto insurance sometimes covers rental trucks, it depends on the policy and truck size. Providers offer supplemental damage waivers and liability coverage, which we highly recommend."
    },
    {
      question: "What is the minimum age to rent a truck?",
      answer: "Most providers require drivers to be at least 18 years old, though some may require you to be 24 or 25 to rent larger commercial trucks without an underage surcharge."
    },
    {
      question: "How long can I rent a truck for?",
      answer: "Rentals can be as short as a few hours for local moves or up to several weeks for cross-country one-way trips. Daily, weekly, and custom duration rates are available."
    },
    {
      question: "Can I extend my rental period?",
      answer: "Yes, you can extend your rental period by contacting the provider directly or managing your reservation through the DityTruck dashboard prior to your original return time."
    }
  ];

  return (
    <section className="w-full py-20 px-6 lg:px-12 relative overflow-hidden bg-navy-dark">
      <div className="max-w-7xl mx-auto space-y-32">
        
        {/* Testimonials */}
        <div>
          <div className="text-center mb-16">
            <span className="text-[#FF6A00] font-semibold tracking-wider text-sm uppercase mb-2 block">Success Stories</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-4">Customer Testimonials</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Thousands of happy movers chose DityTruck to find the perfect vehicle.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-panel p-8 relative group hover:border-[#FF6A00]/50 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="absolute top-6 right-8 text-white/5 group-hover:text-[#FF6A00]/10 transition-colors">
                  <Quote size={80} className="transform rotate-180" />
                </div>
                
                <div className="flex gap-1 mb-6 text-yellow-500">
                  {[1,2,3,4,5].map(star => <Star key={star} size={16} fill="currentColor" />)}
                </div>
                
                <p className="text-slate-300 text-lg leading-relaxed mb-8 relative z-10 italic">
                  "{t.text}"
                </p>
                
                <div className="flex items-center gap-4 relative z-10">
                  <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full border-2 border-slate-700/50 object-cover" />
                  <div>
                    <h4 className="text-white font-bold font-outfit">{t.name}</h4>
                    <span className="text-sm text-[#FF6A00]">{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#FF6A00] font-semibold tracking-wider text-sm uppercase mb-2 block">Support</span>
            <h2 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`glass border rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === i ? 'border-[#FF6A00]/50 shadow-[0_0_20px_rgba(255,106,0,0.15)] bg-slate-900/80' : 'border-slate-800 bg-white/5 hover:border-slate-700'}`}
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-6 md:px-8 py-6 flex justify-between items-center focus:outline-none"
                >
                  <span className={`font-semibold md:text-lg pr-8 transition-colors ${openFaq === i ? 'text-white' : 'text-slate-300'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${openFaq === i ? 'bg-[#FF6A00] text-white rotate-180' : 'bg-white/5 text-slate-400'}`}>
                    <ChevronDown size={18} />
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 md:px-8 pb-8 text-slate-400 leading-relaxed border-t border-slate-800/50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsFAQ;
