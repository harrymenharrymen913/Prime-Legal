import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, X } from 'lucide-react';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cil_cookie_consent');
    if (!consent) {
      // Show banner after 2.5 seconds
      const timer = setTimeout(() => {
        setVisible(true);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cil_cookie_consent', 'accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cil_cookie_consent', 'declined');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="cookie-consent-banner"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md z-40 bg-navy text-white border border-gold/20 rounded-2xl shadow-2xl p-5 overflow-hidden"
        >
          {/* Subtle gold accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1 gold-gradient"></div>

          <div className="flex items-start gap-4 mt-1">
            <div className="p-2 bg-gold/10 text-gold rounded-xl shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div className="space-y-3">
              <div>
                <h4 className="font-serif font-bold text-sm tracking-wide text-gold">Legal Privacy Protection</h4>
                <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                  We leverage cryptographic cookies to analyze site traffic and optimize your advisory encounter. By clicking &quot;Accept&quot;, you consent to our privacy frameworks.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  id="accept-cookies-btn"
                  onClick={handleAccept}
                  className="px-4 py-2 bg-gold hover:bg-gold-light text-navy rounded-full font-semibold text-[10px] uppercase tracking-wider transition-all duration-300 cursor-pointer"
                >
                  Accept All
                </button>
                <button
                  id="decline-cookies-btn"
                  onClick={handleDecline}
                  className="px-3 py-2 border border-gray-500 hover:border-white text-gray-300 hover:text-white rounded-full font-semibold text-[10px] uppercase tracking-wider transition-all duration-300 cursor-pointer"
                >
                  Decline
                </button>
                <button
                  id="dismiss-cookies-btn"
                  onClick={() => setVisible(false)}
                  className="p-1.5 text-gray-400 hover:text-gold ml-auto transition-colors"
                  aria-label="Dismiss cookies notification"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
