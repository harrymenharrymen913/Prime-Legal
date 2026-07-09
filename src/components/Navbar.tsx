import { useState, useEffect } from 'react';
import { Phone, Mail, Search, Menu, X, Sun, Moon, MapPin, ExternalLink } from 'lucide-react';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenAppointment: () => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Navbar({ onOpenSearch, onOpenAppointment, darkMode, setDarkMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scrolling to add frosted sticky effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Practice Areas', href: '#practice-areas' },
    { name: 'Attorneys', href: '#attorneys' },
    { name: 'Conferences', href: '#conferences' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="relative w-full z-40">
      {/* 1. TOP INFORMATION BAR */}
      <div className="bg-navy text-white text-xs border-b border-navy-muted/30 py-2.5 px-4 sm:px-6 lg:px-8 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between font-sans">
          {/* Leftside vital metrics */}
          <div className="flex items-center space-x-6">
            <a
              href="tel:+237674104030"
              className="flex items-center hover:text-gold transition-colors duration-200"
            >
              <Phone className="w-3.5 h-3.5 text-gold mr-1.5" />
              <span>Call Us: +237 674 104 030</span>
            </a>
            <a
              href="https://wa.me/237674104030"
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center hover:text-gold transition-colors duration-200"
            >
              <i className="fa-brands fa-whatsapp text-green-400 text-sm mr-1.5"></i>
              <span>WhatsApp Counsel</span>
            </a>
            <a
              href="mailto:Primelegallawfirm057@gmail.com"
              className="flex items-center hover:text-gold transition-colors duration-200"
            >
              <Mail className="w-3.5 h-3.5 text-gold mr-1.5" />
              <span>Primelegallawfirm057@gmail.com</span>
            </a>
          </div>

          {/* Rightside legal motto and country selector */}
          <div className="flex items-center space-x-6">
            <span className="text-gold font-serif italic font-medium tracking-wider select-none">
              &quot;One Call, That&apos;s All&quot;
            </span>
            <div className="h-4 w-[1px] bg-navy-muted/50"></div>
            <div className="flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold" />
              <span className="font-semibold tracking-wide">Cameroon</span>
              <span className="text-[10px] bg-gold/10 text-gold px-1.5 py-0.5 rounded border border-gold/20">
                Liaison Office
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN STICKY NAVIGATION BAR */}
      <nav
        id="main-nav-bar"
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'fixed top-0 left-0 right-0 bg-white/95 dark:bg-navy/95 shadow-lg overlay-blur border-b border-gray-100 dark:border-navy-muted/30 py-3'
            : 'relative bg-white dark:bg-navy py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <a href="#home" className="flex flex-col select-none max-w-[280px] sm:max-w-md group">
            <span className="font-serif font-bold text-sm sm:text-base md:text-lg leading-tight text-navy dark:text-white group-hover:text-gold transition-colors duration-300">
              Prime Legal
            </span>
            <span className="font-sans text-[10px] sm:text-xs tracking-wider text-gold font-medium uppercase mt-0.5">
              Law Firm
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-xs uppercase tracking-wider font-semibold text-charcoal dark:text-gray-300 hover:text-gold dark:hover:text-gold transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* Search Pop Trigger */}
            <button
              id="search-trigger-btn"
              onClick={onOpenSearch}
              className="p-2 text-charcoal hover:text-gold dark:text-gray-300 dark:hover:text-gold transition-colors cursor-pointer"
              aria-label="Search Archives"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              id="dark-mode-toggle"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-charcoal hover:text-gold dark:text-gray-300 dark:hover:text-gold transition-colors cursor-pointer"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Free Consultation Appointment Button */}
            <button
              id="nav-consultation-btn"
              onClick={onOpenAppointment}
              className="hidden sm:inline-block px-5 py-2.5 bg-navy text-white dark:bg-gold dark:text-navy hover:bg-gold dark:hover:bg-gold-light hover:text-navy text-[11px] font-semibold uppercase tracking-wider rounded-full transition-all duration-300 shadow-md cursor-pointer"
            >
              Consultation
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-charcoal dark:text-white hover:text-gold dark:hover:text-gold transition-colors cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden w-full bg-white dark:bg-navy border-t border-gray-100 dark:border-navy-muted/40 absolute top-full left-0 right-0 py-4 px-6 shadow-xl transition-all duration-300">
            <div className="flex flex-col space-y-3.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-sans text-xs uppercase tracking-wider font-semibold text-charcoal dark:text-gray-300 hover:text-gold dark:hover:text-gold py-1.5 transition-colors border-b border-gray-50 dark:border-navy-muted/20"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-3">
                <button
                  id="mobile-nav-consultation-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAppointment();
                  }}
                  className="w-full text-center py-3 bg-gold text-navy font-semibold text-xs uppercase tracking-wider rounded-full transition-all duration-300"
                >
                  Free Consultation
                </button>
                <div className="flex items-center justify-around text-xs text-gray-500 dark:text-gray-400 py-2 border-t border-gray-100 dark:border-navy-muted/30">
                  <a href="tel:+237674104030" className="flex items-center">
                    <Phone className="w-3.5 h-3.5 text-gold mr-1" /> Call
                  </a>
                  <a href="https://wa.me/237674104030" target="_blank" referrerPolicy="no-referrer" className="flex items-center">
                    <i className="fa-brands fa-whatsapp text-green-400 text-sm mr-1.5"></i> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
