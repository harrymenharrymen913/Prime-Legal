import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, X, BookOpen, Share2, Facebook, Linkedin, Twitter } from 'lucide-react';
import { blogArticles } from '../data';
import { BlogArticle } from '../types';

interface LatestArticlesProps {
  onOpenArticleId?: string | null;
  onClearArticleId?: () => void;
}

export default function LatestArticles({ onOpenArticleId, onClearArticleId }: LatestArticlesProps) {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [shared, setShared] = useState(false);

  // If search triggers opening an article, align state
  if (onOpenArticleId) {
    const article = blogArticles.find(a => a.id === onOpenArticleId);
    if (article && activeArticle?.id !== onOpenArticleId) {
      setActiveArticle(article);
      if (onClearArticleId) onClearArticleId();
    }
  }

  const handleShare = () => {
    setShared(true);
    setTimeout(() => setShared(false), 2500);
  };

  return (
    <section id="blog" className="py-20 bg-white dark:bg-navy-dark text-charcoal dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold tracking-widest text-gold uppercase">Legal Insights</h2>
          <h3 className="text-3xl sm:text-4xl font-serif font-bold text-navy dark:text-white">
            Latest Articles & Briefs
          </h3>
          <div className="w-16 h-1 bg-gold mx-auto rounded"></div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-sans">
            Deep-dives and strategic breakdowns on statutory compliance, debt recovery protocols, and real estate litigation.
          </p>
        </div>

        {/* 3 Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogArticles.map((article) => (
            <article
              key={article.id}
              className="group bg-cream/25 dark:bg-navy border border-gray-100 dark:border-navy-muted/30 hover:border-gold/50 dark:hover:border-gold/50 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Thumbnail header */}
              <div className="relative overflow-hidden aspect-video">
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-all duration-300 z-10"></div>
                <img
                  src={article.image}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                {/* Category pill */}
                <span className="absolute top-4 left-4 z-20 bg-navy text-gold text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border border-gold/30">
                  {article.category}
                </span>
              </div>

              {/* Text metadata */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div className="space-y-3">
                  <div className="flex items-center text-[10px] text-gray-400 dark:text-gray-500 font-mono space-x-4">
                    <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1 text-gold" /> {article.date}</span>
                    <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1 text-gold" /> {article.readTime}</span>
                  </div>
                  <h4 className="font-serif font-bold text-base sm:text-lg text-navy dark:text-white group-hover:text-gold transition-colors line-clamp-2">
                    {article.title}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-100 dark:border-navy-muted/20 mt-6">
                  <button
                    onClick={() => setActiveArticle(article)}
                    className="text-xs font-bold uppercase tracking-wider text-gold hover:text-gold-light inline-flex items-center group/btn cursor-pointer transition-colors"
                  >
                    Read Full Article <Clock className="w-3.5 h-3.5 ml-1.5 transform group-hover/btn:rotate-12 transition-transform" />
                  </button>
                </div>
              </div>

            </article>
          ))}
        </div>

        {/* Blog Article Reader Modal Overlay */}
        <AnimatePresence>
          {activeArticle && (
            <motion.div
              id="article-reader-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/95 overlay-blur"
              onClick={(e) => {
                if (e.target === e.currentTarget) setActiveArticle(null);
              }}
            >
              <motion.div
                id="article-reader-container"
                initial={{ scale: 0.95, y: 15, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 15, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="w-full max-w-2xl bg-white dark:bg-navy border border-gray-100 dark:border-navy-muted rounded-2xl shadow-2xl overflow-hidden text-charcoal dark:text-white"
              >
                {/* Header covering image */}
                <div className="relative h-48 sm:h-64 bg-navy">
                  <div className="absolute inset-0 bg-gradient-to-t from-navy dark:from-navy via-navy/50 to-transparent z-10"></div>
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <button
                    id="close-article-reader"
                    onClick={() => {
                      setActiveArticle(null);
                      if (onClearArticleId) onClearArticleId();
                    }}
                    className="absolute top-4 right-4 z-20 p-1.5 rounded-full text-white hover:text-gold bg-navy-dark/60 hover:bg-navy-dark transition-all cursor-pointer"
                    aria-label="Close reader overlay"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-4 left-6 z-20 bg-gold text-navy text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border border-gold/20">
                    {activeArticle.category}
                  </span>
                </div>

                {/* Article textual context */}
                <div className="p-6 sm:p-8 space-y-4 max-h-[50vh] overflow-y-auto scrollbar">
                  <div className="flex items-center text-[10px] text-gray-400 dark:text-gray-500 font-mono space-x-4">
                    <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1 text-gold" /> Published: {activeArticle.date}</span>
                    <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1 text-gold" /> {activeArticle.readTime}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-navy dark:text-white leading-tight">
                    {activeArticle.title}
                  </h3>

                  <div className="w-12 h-1 bg-gold rounded"></div>

                  <div className="space-y-4 font-sans text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    <p className="font-semibold text-navy dark:text-gold text-sm sm:text-base italic">
                      {activeArticle.excerpt}
                    </p>
                    <p className="pt-2">{activeArticle.content}</p>
                    <p>
                      In high-stakes corporate litigation, failing to file proper annual report audits or post-incorporation amendments can result in immediate default awards, regulatory penalties, or corporate suspension. Corporate & Litigation Lawyers by Ibukun Ade & Associates provides full proxy filing support to keep your enterprise secure under active business operations.
                    </p>
                  </div>
                </div>

                {/* Sticky social footer */}
                <div className="bg-gray-50 dark:bg-navy-dark p-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-gray-100 dark:border-navy-muted/30 text-xs">
                  <div className="flex items-center space-x-3 text-gray-400 dark:text-gray-500 font-sans">
                    <BookOpen className="w-4.5 h-4.5 text-gold" />
                    <span>Authored by Partner Ibukun Adeboye</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <button
                      onClick={handleShare}
                      className="px-3 py-1.5 bg-gray-100 hover:bg-gold/20 dark:bg-navy text-charcoal dark:text-gray-300 hover:text-gold rounded-full flex items-center transition-all cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5 mr-1.5" />
                      <span>{shared ? 'Link Copied!' : 'Copy Link'}</span>
                    </button>
                    <div className="flex items-center space-x-1.5">
                      <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-1.5 text-gray-400 hover:text-gold transition-colors"><Facebook className="w-4 h-4" /></a>
                      <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-1.5 text-gray-400 hover:text-gold transition-colors"><Linkedin className="w-4 h-4" /></a>
                      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-1.5 text-gray-400 hover:text-gold transition-colors"><Twitter className="w-4 h-4" /></a>
                    </div>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
