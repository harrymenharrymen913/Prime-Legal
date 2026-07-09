import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { faqs } from '../data';

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-20 bg-gray-50 dark:bg-navy text-charcoal dark:text-white transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold tracking-widest text-gold uppercase">Legal Advisory Help</h2>
          <h3 className="text-3xl sm:text-4xl font-serif font-bold text-navy dark:text-white">
            Frequently Asked Questions
          </h3>
          <div className="w-16 h-1 bg-gold mx-auto rounded"></div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-sans">
            Clear, transparent answers to corporate filings, fee structuring, client privilege protocols, and boardroom defense.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white dark:bg-navy-dark border border-gray-100 dark:border-navy-muted/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Accordion Toggle Header */}
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 font-serif font-bold text-sm sm:text-base text-navy dark:text-white hover:text-gold dark:hover:text-gold transition-colors duration-200 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-start">
                    <HelpCircle className="w-4.5 h-4.5 text-gold mr-3 shrink-0 mt-0.5" />
                    {item.question}
                  </span>
                  <span className="shrink-0 text-gold p-1 bg-gray-50 dark:bg-navy rounded-full border border-gray-100 dark:border-navy-muted/30">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {/* Accordion Expandable Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="p-5 sm:p-6 pt-0 border-t border-gray-50 dark:border-navy-muted/20 text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed font-sans">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
