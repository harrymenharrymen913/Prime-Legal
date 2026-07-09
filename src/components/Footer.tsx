import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Facebook, Linkedin, Twitter, ArrowRight, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onOpenAppointment: () => void;
  onOpenPractice: (id: string) => void;
}

export default function Footer({ onOpenAppointment, onOpenPractice }: FooterProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) return;
    localStorage.setItem('cil_newsletter_subscribed', 'true');
    setSubmitted(true);
    setEmail('');
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Our Firm', href: '#about' },
    { name: 'Practice Specialities', href: '#practice-areas' },
    { name: 'Managing Partners', href: '#attorneys' },
    { name: 'Conferences & Events', href: '#conferences' },
    { name: 'Blog Insights', href: '#blog' },
    { name: 'Contact Chambers', href: '#contact' },
  ];

  const practiceQuickLinks = [
    { name: 'Corporate Law', id: 'corporate-law' },
    { name: 'Civil Rights Litigation', id: 'civil-rights' },
    { name: 'Family Law', id: 'family-law' },
    { name: 'Immigration Law', id: 'immigration' },
    { name: 'Real Estate & Facility', id: 'real-estate' },
    { name: 'Civil Litigation', id: 'civil-litigation' },
    { name: 'Intellectual Property', id: 'intellectual-property' },
  ];

  return (
    <footer className="bg-navy-dark text-white border-t border-gold/10 relative overflow-hidden">
      {/* Absolute top thin gold border line */}
      <div className="absolute top-0 left-0 right-0 h-1 gold-gradient"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        
        {/* Core Multi-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
          
          {/* Column 1: Brand & Bio (3/12) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif font-extrabold text-base leading-tight">
              Prime Legal
            </h4>
            <p className="font-sans text-[10px] uppercase tracking-widest text-gold font-semibold mt-0.5">
              Law Firm
            </p>
            <p className="text-xs text-gray-400 leading-relaxed font-sans pt-1">
              Elevating legal representation with tailored excellence. We provide premium advice, aggressive litigation counsel, and meticulous corporate transactional filings globally.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-gold/20 text-gray-400 hover:text-gold rounded-full border border-white/10 transition-all" aria-label="Facebook Page"><Facebook className="w-4 h-4" /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-gold/20 text-gray-400 hover:text-gold rounded-full border border-white/10 transition-all" aria-label="LinkedIn Profile"><Linkedin className="w-4 h-4" /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-gold/20 text-gray-400 hover:text-gold rounded-full border border-white/10 transition-all" aria-label="Twitter Page"><Twitter className="w-4 h-4" /></a>
              <a href="https://wa.me/237674104030" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-gold/20 text-gray-400 hover:text-gold rounded-full border border-white/10 transition-all" aria-label="WhatsApp Hotline"><i className="fa-brands fa-whatsapp text-sm text-green-400"></i></a>
            </div>
          </div>

          {/* Column 2: Quick Links (2/12) */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="font-serif font-bold text-xs uppercase tracking-widest text-gold">
              Quick Links
            </h5>
            <div className="w-8 h-[2px] bg-gold rounded"></div>
            <ul className="space-y-2 text-xs text-gray-400">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="hover:text-gold transition-colors block py-0.5"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Practice Areas (3/12) */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="font-serif font-bold text-xs uppercase tracking-widest text-gold">
              Specialties
            </h5>
            <div className="w-8 h-[2px] bg-gold rounded"></div>
            <ul className="space-y-2 text-xs text-gray-400">
              {practiceQuickLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onOpenPractice(link.id)}
                    className="hover:text-gold transition-colors text-left block py-0.5 cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Office Coordinates & Hours (2/12) */}
          <div className="lg:col-span-2 space-y-4 text-xs text-gray-400">
            <h5 className="font-serif font-bold text-xs uppercase tracking-widest text-gold">
              Chambers
            </h5>
            <div className="w-8 h-[2px] bg-gold rounded"></div>
            <ul className="space-y-3.5 pt-1">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 text-gold mr-2.5 shrink-0 mt-0.5" />
                <span>Prime Legal, City Chemist, Bamenda, Cameroon.</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 text-gold mr-2.5 shrink-0" />
                <a href="tel:+237674104030" className="hover:text-gold transition-colors">+237 674 104 030</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 text-gold mr-2.5 shrink-0" />
                <a href="mailto:Primelegallawfirm057@gmail.com" className="hover:text-gold transition-colors">Primelegallawfirm057@gmail.com</a>
              </li>
              <li className="flex items-start">
                <Clock className="w-4 h-4 text-gold mr-2.5 shrink-0 mt-0.5" />
                <div>
                  <p>Mon — Fri (GMT+1)</p>
                  <p className="text-[10px] text-gray-500">08:00 AM — 06:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 5: Newsletter Inline Signup (3/12) */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="font-serif font-bold text-xs uppercase tracking-widest text-gold">
              The Advisory Memo
            </h5>
            <div className="w-8 h-[2px] bg-gold rounded"></div>
            <p className="text-xs text-gray-400 leading-relaxed font-sans pt-1">
              Register for periodic insights on litigation precedents, regulatory suspensions, and debt strategies.
            </p>
            
            <AnimatePresence mode="wait">
              {!submitted ? (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="legal@partner.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl outline-none text-xs text-white placeholder-gray-500 focus:border-gold transition-colors"
                    />
                    <button
                      id="footer-newsletter-btn"
                      type="submit"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gold hover:text-white transition-colors cursor-pointer"
                      aria-label="Submit subscribe"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-3 bg-gold/10 border border-gold/30 rounded-xl text-gold text-[11px] flex items-center space-x-2"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Subscribed! Welcome to the Circle.</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              id="footer-booking-shortcut"
              onClick={onOpenAppointment}
              className="w-full text-center py-2.5 border border-gold/40 hover:border-gold text-gold hover:text-white bg-gold/5 hover:bg-gold/10 text-[10px] font-semibold uppercase tracking-wider rounded-lg transition-all duration-300 cursor-pointer"
            >
              Rapid Appointment Scheduler
            </button>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 border-t border-white/5 text-center flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <p className="font-sans">
            © 2026 Prime Legal Law Firm. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <a href="#about" className="hover:text-gold transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#practice-areas" className="hover:text-gold transition-colors">Counsel Privilege Terms</a>
            <span>•</span>
            <span className="text-[10px] bg-gold/10 text-gold px-2 py-0.5 rounded border border-gold/20 select-none font-mono">
              SLA Compliant
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
