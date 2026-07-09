import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  // Testimonials autoplay interval (7 seconds)
  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="py-20 bg-gray-50 dark:bg-navy text-charcoal dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold tracking-widest text-gold uppercase">Corporate Trust</h2>
          <h3 className="text-3xl sm:text-4xl font-serif font-bold text-navy dark:text-white">
            Client Citations & Testimonials
          </h3>
          <div className="w-16 h-1 bg-gold mx-auto rounded"></div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-sans">
            Hear from multinational executives, developers, and local leaders who have achieved security under our stewardship.
          </p>
        </div>

        {/* Carousel stage */}
        <div className="relative max-w-4xl mx-auto bg-white dark:bg-navy-dark border border-gray-100 dark:border-navy-muted/30 rounded-3xl p-8 sm:p-12 shadow-xl overflow-hidden">
          
          {/* Quote watermark icon */}
          <Quote className="absolute right-8 top-8 w-24 h-24 text-gray-100 dark:text-navy-muted/10 pointer-events-none transform rotate-12" />

          {/* Testimonial Active Slide */}
          <div className="min-h-[220px] flex flex-col justify-between relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Star Ratings */}
                <div className="flex items-center space-x-1">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>

                {/* Content quotation */}
                <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 italic font-serif leading-relaxed">
                  &quot;{testimonials[current].content}&quot;
                </p>

                {/* Client Meta Info (Profile photo + Name + Title) */}
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border-2 border-gold"
                  />
                  <div>
                    <h5 className="font-serif font-bold text-sm sm:text-base text-navy dark:text-white">
                      {testimonials[current].name}
                    </h5>
                    <p className="text-[11px] sm:text-xs text-gold font-semibold">
                      {testimonials[current].role} — <span className="text-gray-400 dark:text-gray-500">{testimonials[current].company}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between pt-8 border-t border-gray-100 dark:border-navy-muted/30 mt-8">
              {/* Dot Indicators */}
              <div className="flex space-x-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrent(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      current === idx ? 'w-6 bg-gold' : 'w-2 bg-gray-200 dark:bg-navy-muted'
                    }`}
                    aria-label={`Go to review ${idx + 1}`}
                  ></button>
                ))}
              </div>

              {/* Navigation arrows */}
              <div className="flex items-center space-x-3">
                <button
                  id="prev-testimonial-btn"
                  onClick={prevSlide}
                  className="p-2 border border-gray-200 dark:border-navy-muted hover:border-gold hover:text-gold text-gray-400 dark:text-gray-300 rounded-full hover:bg-gray-50 dark:hover:bg-navy transition-all cursor-pointer"
                  aria-label="Previous Testimonial"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  id="next-testimonial-btn"
                  onClick={nextSlide}
                  className="p-2 border border-gray-200 dark:border-navy-muted hover:border-gold hover:text-gold text-gray-400 dark:text-gray-300 rounded-full hover:bg-gray-50 dark:hover:bg-navy transition-all cursor-pointer"
                  aria-label="Next Testimonial"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
