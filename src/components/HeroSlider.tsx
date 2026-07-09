import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ShieldCheck, Award, Briefcase } from 'lucide-react';
import { heroSlides } from '../data';

interface HeroSliderProps {
  onOpenAppointment: () => void;
}

export default function HeroSlider({ onOpenAppointment }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  // Auto-play interval (6 seconds)
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section id="home" className="relative h-[85vh] sm:h-[90vh] min-h-[550px] w-full overflow-hidden bg-navy">
      
      {/* 1. SLIDE TRACK */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Main Background Image */}
          <img
            src={heroSlides[current].image}
            alt={heroSlides[current].title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          {/* Dark Overlay with gold/navy hues */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/80 to-transparent"></div>
        </motion.div>
      </AnimatePresence>

      {/* 2. SLIDE CONTENT */}
      <div className="absolute inset-0 z-10 flex items-center justify-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl text-white space-y-6">
            
            {/* Top Badge Accent */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-semibold uppercase tracking-wider select-none"
            >
              {current === 0 ? (
                <ShieldCheck className="w-3.5 h-3.5" />
              ) : current === 1 ? (
                <Award className="w-3.5 h-3.5" />
              ) : (
                <Briefcase className="w-3.5 h-3.5" />
              )}
              <span>
                {current === 0 ? 'Bespoke Counsel' : current === 1 ? 'High-Stakes Litigation' : 'Corporate Ingenuity'}
              </span>
            </motion.div>

            {/* Headline Title */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-extrabold tracking-tight text-white leading-[1.1] text-shadow-gold"
            >
              {heroSlides[current].title}
            </motion.h1>

            {/* Subheadline description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed font-sans max-w-xl"
            >
              {heroSlides[current].subtitle}
            </motion.p>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
            >
              <a
                href="#attorneys"
                className="px-8 py-3.5 border-2 border-gold text-gold hover:bg-gold hover:text-navy text-xs font-bold uppercase tracking-wider rounded-full text-center transition-all duration-300 shadow-md cursor-pointer"
              >
                Meet Our Team
              </a>
              <button
                id="hero-book-btn"
                onClick={onOpenAppointment}
                className="px-8 py-3.5 gold-gradient hover:gold-gradient-hover text-white text-xs font-bold uppercase tracking-wider rounded-full text-center transition-all duration-300 shadow-lg cursor-pointer"
              >
                Free Consultation
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 3. SLIDER NAVIGATION ARROWS */}
      <button
        id="prev-slide-btn"
        onClick={prevSlide}
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full border border-white/20 hover:border-gold hover:text-gold text-white bg-navy-dark/40 hover:bg-navy-dark/80 transition-all cursor-pointer hidden sm:flex items-center justify-center"
        aria-label="Previous Slide"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      <button
        id="next-slide-btn"
        onClick={nextSlide}
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full border border-white/20 hover:border-gold hover:text-gold text-white bg-navy-dark/40 hover:bg-navy-dark/80 transition-all cursor-pointer hidden sm:flex items-center justify-center"
        aria-label="Next Slide"
      >
        <ArrowRight className="w-5 h-5" />
      </button>

      {/* 4. SLIDER DOTS INDICATORS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              current === idx ? 'w-8 bg-gold' : 'w-2 bg-white/40'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
}
