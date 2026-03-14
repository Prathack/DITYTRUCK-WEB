import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PhoneCall, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'How To Videos', href: '#' },
    { name: "The Concierge's Desk", href: '#' },
    { name: 'Trucks', href: '#' },
    { name: 'Moving Labor', href: '#' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 lg:px-12 ${
        isScrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div 
        className={`max-w-7xl mx-auto rounded-2xl flex items-center justify-between transition-all duration-300 ${
          isScrolled ? 'glass px-6 py-3 border border-white/10' : 'bg-transparent px-4 py-2'
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg orange-gradient flex items-center justify-center text-white font-bold text-xl group-hover:shadow-[0_0_15px_rgba(255,106,0,0.6)] transition-all">
            D
          </div>
          <span className="text-xl font-bold font-outfit text-white tracking-wide">
            Dity<span className="text-gradient-orange">Truck</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF6A00] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <a 
            href="tel:8337218334" 
            className="flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel hover:bg-white/10 transition-all border border-white/10 text-white font-medium text-sm group"
          >
            <PhoneCall size={16} className="text-[#FF6A00] group-hover:animate-pulse" />
            <span>(833) 721 8334</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-6 right-6 mt-2 glass-dark rounded-2xl p-6 flex flex-col gap-4 border border-white/10 shadow-2xl"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-white font-medium p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="h-px w-full bg-white/10 my-2"></div>
          <a 
            href="tel:8337218334" 
            className="flex items-center justify-center gap-2 p-3 rounded-xl orange-gradient text-white font-medium"
          >
            <PhoneCall size={18} />
            <span>Call Now: (833) 721 8334</span>
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
