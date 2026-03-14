import React from 'react';
import { Mail, ArrowRight, Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#0A0F1D] pt-20 border-t border-slate-800 relative overflow-hidden">
      {/* Glow orb */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#FF6A00] opacity-10 blur-[120px] rounded-[100%] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Subscription Section */}
        <div className="w-full glass-panel border border-slate-700/50 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 mb-20 transform -translate-y-12 shadow-2xl bg-slate-900/80">
          <div className="max-w-lg">
            <h3 className="text-3xl font-outfit font-bold text-white mb-2">Book your first truck with us right now</h3>
            <p className="text-slate-400 text-sm">Get latest update from us. You can cancel any time.</p>
          </div>
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4 flex-1 max-w-md justify-end">
            <div className="relative w-full">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full bg-white/5 border border-slate-700 text-white placeholder-slate-500 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-[#FF6A00] transition-colors"
              />
            </div>
            <button className="px-8 py-4 rounded-xl orange-gradient text-white font-bold whitespace-nowrap hover:shadow-[0_0_20px_rgba(255,106,0,0.5)] transition-all flex justify-center items-center gap-2">
              Subscribe <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16 border-b border-slate-800 pb-16">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6 group inline-flex">
              <div className="w-8 h-8 rounded-lg orange-gradient flex items-center justify-center text-white font-bold text-xl group-hover:shadow-[0_0_15px_rgba(255,106,0,0.6)] transition-all">
                D
              </div>
              <span className="text-2xl font-bold font-outfit text-white tracking-wide">
                Dity<span className="text-gradient-orange">Truck</span>
              </span>
            </a>
            <p className="text-slate-400 mb-8 max-w-xs leading-relaxed">
              The premium destination for truck rentals. Compare, book, and hit the road effortlessly.
            </p>
            <div className="flex gap-4">
              {[Twitter, Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-400 hover:text-white hover:border-[#FF6A00] hover:bg-[#FF6A00]/10 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Home</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors text-sm">About Us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors text-sm">Contact Us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors text-sm">Trustpilot</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors text-sm">Load Help</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors text-sm">Tutorial</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-6">Info</h4>
            <ul className="space-y-4">
              <li className="text-slate-400 text-sm flex gap-2">
                <span className="font-semibold text-slate-300">Location:</span> 
                Atlanta, GA 30318,<br/>United States
              </li>
              <li className="text-slate-400 text-sm flex flex-col gap-1 mt-4">
                <span className="font-semibold text-slate-300">Customer Service:</span>
                <a href="mailto:reservation@ditytruck.com" className="hover:text-[#FF6A00] transition-colors text-[#FF6A00]">reservation@ditytruck.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="py-6 text-center text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© Copyright 2022 By DityTruck</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
