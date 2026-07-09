import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Scale, FileText, HelpCircle, ArrowRight } from 'lucide-react';
import { practiceAreas, blogArticles, faqs } from '../data';

interface SearchPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPractice: (id: string) => void;
  onOpenArticle: (id: string) => void;
}

export default function SearchPopup({ isOpen, onClose, onOpenPractice, onOpenArticle }: SearchPopupProps) {
  const [query, setQuery] = useState('');

  // Close search on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const filteredPractice = query.trim() === '' ? [] : practiceAreas.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.shortDescription.toLowerCase().includes(query.toLowerCase()) ||
    p.keyServices.some(s => s.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredArticles = query.trim() === '' ? [] : blogArticles.filter(a =>
    a.title.toLowerCase().includes(query.toLowerCase()) ||
    a.excerpt.toLowerCase().includes(query.toLowerCase()) ||
    a.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredFaqs = query.trim() === '' ? [] : faqs.filter(f =>
    f.question.toLowerCase().includes(query.toLowerCase()) ||
    f.answer.toLowerCase().includes(query.toLowerCase())
  );

  const totalResults = filteredPractice.length + filteredArticles.length + filteredFaqs.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="search-popup-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-navy-dark/95 overlay-blur"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            id="search-popup-container"
            initial={{ scale: 0.95, y: -20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: -20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full max-w-2xl bg-white dark:bg-navy border border-gray-100 dark:border-navy-muted rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Search Input Bar */}
            <div className="relative flex items-center border-b border-gray-100 dark:border-navy-muted p-5">
              <Search className="w-6 h-6 text-gold mr-4 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search practice areas, legal articles, or FAQs..."
                autoFocus
                className="w-full text-lg text-charcoal dark:text-white bg-transparent outline-none placeholder-gray-400 dark:placeholder-gray-500 font-sans"
              />
              <button
                id="close-search-btn"
                onClick={onClose}
                className="p-1 rounded-full text-gray-400 hover:text-gold dark:hover:text-gold hover:bg-gray-50 dark:hover:bg-navy-light transition-all shrink-0"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results Area */}
            <div className="max-h-[60vh] overflow-y-auto p-6 scrollbar">
              {query.trim() === '' ? (
                <div className="text-center py-8 text-gray-400 dark:text-gray-500">
                  <Search className="w-12 h-12 text-gray-200 dark:text-navy-muted mx-auto mb-3" />
                  <p className="font-medium text-sm">Begin typing to search our premium archives...</p>
                  <p className="text-xs mt-1 text-gray-400">E.g., "debt recovery", "incorporation", "litigation"</p>
                </div>
              ) : totalResults === 0 ? (
                <div className="text-center py-8 text-gray-400 dark:text-gray-500">
                  <p className="font-medium">No legal articles or practices found matching your search.</p>
                  <p className="text-xs mt-1">Please try different keywords, or call our offices directly.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Practice Areas Results */}
                  {filteredPractice.length > 0 && (
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-gold uppercase mb-3 flex items-center">
                        <Scale className="w-3.5 h-3.5 mr-1.5" /> Practice Areas ({filteredPractice.length})
                      </h4>
                      <div className="space-y-2">
                        {filteredPractice.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => {
                              onOpenPractice(p.id);
                              onClose();
                            }}
                            className="w-full text-left p-3.5 rounded-xl border border-gray-50 dark:border-navy-muted/50 hover:border-gold/50 dark:hover:border-gold/50 bg-gray-50/50 dark:bg-navy-dark/40 hover:bg-white dark:hover:bg-navy-light transition-all flex items-center justify-between group cursor-pointer"
                          >
                            <div>
                              <p className="font-semibold text-charcoal dark:text-white group-hover:text-gold transition-colors text-sm">{p.title}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mt-0.5">{p.shortDescription}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gold transform group-hover:translate-x-1 transition-all" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Articles Results */}
                  {filteredArticles.length > 0 && (
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-gold uppercase mb-3 flex items-center">
                        <FileText className="w-3.5 h-3.5 mr-1.5" /> Legal Insights ({filteredArticles.length})
                      </h4>
                      <div className="space-y-2">
                        {filteredArticles.map((a) => (
                          <button
                            key={a.id}
                            onClick={() => {
                              onOpenArticle(a.id);
                              onClose();
                            }}
                            className="w-full text-left p-3.5 rounded-xl border border-gray-50 dark:border-navy-muted/50 hover:border-gold/50 dark:hover:border-gold/50 bg-gray-50/50 dark:bg-navy-dark/40 hover:bg-white dark:hover:bg-navy-light transition-all flex items-center justify-between group cursor-pointer"
                          >
                            <div>
                              <p className="font-semibold text-charcoal dark:text-white group-hover:text-gold transition-colors text-sm">{a.title}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mt-0.5">{a.excerpt}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gold transform group-hover:translate-x-1 transition-all" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* FAQ Results */}
                  {filteredFaqs.length > 0 && (
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-gold uppercase mb-3 flex items-center">
                        <HelpCircle className="w-3.5 h-3.5 mr-1.5" /> Frequently Asked Questions ({filteredFaqs.length})
                      </h4>
                      <div className="space-y-2">
                        {filteredFaqs.map((f) => (
                          <div
                            key={f.id}
                            className="p-3.5 rounded-xl border border-gray-50 dark:border-navy-muted/30 bg-gray-50/30 dark:bg-navy-dark/20 text-left"
                          >
                            <p className="font-medium text-charcoal dark:text-white text-sm">Q: {f.question}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">A: {f.answer}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Sticky Search Footer with key hints */}
            <div className="bg-gray-50 dark:bg-navy-dark p-4 text-center border-t border-gray-100 dark:border-navy-muted">
              <p className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                Press <span className="px-1.5 py-0.5 bg-white dark:bg-navy border border-gray-200 dark:border-navy-muted rounded shadow-sm">ESC</span> to dismiss search overlay.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
