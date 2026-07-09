import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, X, CheckCircle } from 'lucide-react';

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const isSubscribed = localStorage.getItem('cil_newsletter_subscribed');
    const dismissed = sessionStorage.getItem('cil_newsletter_dismissed');

    if (!isSubscribed && !dismissed) {
      // Prompt popup after 12 seconds for high-intent visitors
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 12000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    sessionStorage.setItem('cil_newsletter_dismissed', 'true');
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please provide a valid corporate email.');
      return;
    }
    setError('');
    localStorage.setItem('cil_newsletter_subscribed', 'true');
    setSubmitted(true);
    setTimeout(() => {
      setIsOpen(false);
    }, 3500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="newsletter-popup-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/80 overlay-blur"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleDismiss();
          }}
        >
          <motion.div
            id="newsletter-popup-container"
            initial={{ scale: 0.9, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 30, opacity: 0 }}
            className="relative w-full max-w-md bg-white dark:bg-navy border border-gray-100 dark:border-navy-muted rounded-2xl shadow-2xl p-8 overflow-hidden text-charcoal dark:text-white"
          >
            {/* Elegant corner gold vector banner */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gold/10 rounded-bl-full pointer-events-none"></div>

            <button
              id="close-newsletter-popup"
              onClick={handleDismiss}
              className="absolute top-4 right-4 p-1 rounded-full text-gray-400 hover:text-gold hover:bg-gray-50 dark:hover:bg-navy-light transition-all cursor-pointer"
              aria-label="Dismiss newsletter popup"
            >
              <X className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  <div className="p-3 bg-gold/10 text-gold rounded-2xl w-fit">
                    <Mail className="w-6 h-6" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif font-bold text-xl leading-tight dark:text-white">
                      The Litigation Digest
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Receive executive updates on regulatory compliance changes, debt recovery precedents, and facility management legal codes directly from Ibukun Adeboye.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="space-y-1">
                      <input
                        type="email"
                        required
                        placeholder="executive@yourfirm.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-muted rounded-xl outline-none text-sm focus:border-gold dark:focus:border-gold"
                      />
                      {error && <p className="text-[10px] text-red-500 font-medium pl-1">{error}</p>}
                    </div>

                    <button
                      id="subscribe-newsletter-submit"
                      type="submit"
                      className="w-full py-3 bg-navy hover:bg-navy-light dark:bg-gold dark:hover:bg-gold-light text-white dark:text-navy rounded-xl font-semibold tracking-wider text-xs uppercase shadow-md transition-all duration-300 cursor-pointer"
                    >
                      Subscribe Privately
                    </button>
                  </form>

                  <p className="text-[10px] text-center text-gray-400 dark:text-gray-500">
                    We value integrity. No spam. You may cancel with one click.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-6 space-y-4"
                >
                  <CheckCircle className="w-12 h-12 text-gold mx-auto animate-bounce" />
                  <div>
                    <h4 className="font-serif font-bold text-lg text-navy dark:text-white">Subscription Registered</h4>
                    <p className="text-xs text-gold font-medium mt-1">Welcome to the Legal Inner-Circle</p>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed px-2">
                    Your exclusive copy of the <strong className="text-charcoal dark:text-white">Q3 Corporate Governance Blueprint</strong> is on its way to your inbox.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
