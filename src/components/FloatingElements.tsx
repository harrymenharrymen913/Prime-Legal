import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, ArrowUp, MessageSquare, Send, X, Bot, ShieldCheck, User } from 'lucide-react';

interface FloatingElementsProps {
  onOpenAppointment: () => void;
}

export default function FloatingElements({ onOpenAppointment }: FloatingElementsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  // Interactive Live Chat state
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string; time: string }>>([
    { sender: 'bot', text: 'Welcome to Ibukun Ade & Associates. I am your automated legal assistant. How can we serve you today?', time: 'Just now' }
  ]);
  const [inputText, setInputText] = useState('');
  const [unread, setUnread] = useState(true);

  // Monitor page offset to trigger scroll-to-top
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = inputText.trim();
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [...prev, { sender: 'user', text: userMsg, time: now }]);
    setInputText('');

    // Simulate smart bot response based on keywords
    setTimeout(() => {
      let reply = 'Thank you for your message. Your inquiry has been routed to our corporate litigation administrators. To lock in a prompt callback, would you like to request an official consultation?';
      
      const lower = userMsg.toLowerCase();
      if (lower.includes('debt') || lower.includes('recovery') || lower.includes('money')) {
        reply = 'Under Partner Ibukun Adeboye, we offer premium Debt Recovery Services. We structure legal demand protocols and rapid court motions to secure unpaid assets. Let’s book a private consultation now to review your invoices.';
      } else if (lower.includes('incorporation') || lower.includes('registration') || lower.includes('formation') || lower.includes('cac')) {
        reply = 'We handle complete Corporate Incorporations and Post-Incorporation Amendments. We guarantee rapid filings and corporate compliance. Let’s request a consultation to get your documents organized.';
      } else if (lower.includes('property') || lower.includes('facility') || lower.includes('lease') || lower.includes('rent')) {
        reply = 'Our dedicated Property and Facility Management lawyers structure airtight landlord agreements, resolve compliance disputes, and manage commercial properties. Shall we schedule an advisory session?';
      } else if (lower.includes('court') || lower.includes('litigation') || lower.includes('sue') || lower.includes('lawyer')) {
        reply = 'Corporate Litigation is our marquee practice area. Managing Partner Ibukun Adeboye handles high-stakes commercial breaches and appellate litigation. We highly recommend booking an official consult.';
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: reply, time: now }]);
    }, 1000);
  };

  return (
    <>
      {/* 1. SCROLL TO TOP FLOATER */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="scroll-to-top-btn"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={handleScrollToTop}
            className="fixed bottom-6 right-6 z-30 p-3 bg-navy hover:bg-gold text-white hover:text-navy rounded-full border border-gold/15 shadow-xl transition-all cursor-pointer hidden md:flex items-center justify-center"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 2. FLOATING WHATSAPP BUTTON */}
      <a
        id="floating-whatsapp-btn"
        href="https://wa.me/2348163260500"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-30 p-4 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center animate-pulse"
        aria-label="WhatsApp Direct Support"
      >
        <i className="fa-brands fa-whatsapp text-2xl"></i>
      </a>

      {/* 3. MOBILE STICKY CALL ACTION (Only triggers on small screens) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-navy border-t border-gold/30 p-3 sm:p-4 grid grid-cols-2 gap-3 md:hidden">
        <a
          href="tel:+2348163260500"
          className="w-full py-2.5 bg-navy border border-gold/40 text-gold font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center space-x-2"
        >
          <Phone className="w-4 h-4 text-gold" />
          <span>Call Counsel</span>
        </a>
        <button
          id="mobile-sticky-book-btn"
          onClick={onOpenAppointment}
          className="w-full py-2.5 gold-gradient text-white font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center shadow-md cursor-pointer"
        >
          <span>Book Consult</span>
        </button>
      </div>

      {/* 4. LIVE ASSISTANT CHAT WIDGET */}
      <div className="fixed bottom-20 right-6 z-30 hidden md:block">
        
        {/* Toggle chat bubble button */}
        <button
          id="toggle-livechat-widget"
          onClick={() => {
            setIsChatOpen(!isChatOpen);
            setUnread(false);
          }}
          className={`p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center cursor-pointer relative ${
            isChatOpen ? 'bg-gold text-navy rotate-90' : 'bg-navy border border-gold/20 text-gold hover:bg-gold hover:text-navy hover:scale-105'
          }`}
          aria-label="Live Chat Assistant"
        >
          {isChatOpen ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
          
          {/* Pulsing notification indicator */}
          {!isChatOpen && unread && (
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border border-navy animate-bounce"></span>
          )}
        </button>

        {/* Dynamic chat container window overlay */}
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              id="livechat-popup-window"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="absolute bottom-16 right-0 w-80 bg-white dark:bg-navy border border-gray-100 dark:border-navy-muted rounded-2xl shadow-2xl overflow-hidden flex flex-col text-charcoal dark:text-white"
            >
              {/* Chat header */}
              <div className="p-4 bg-navy text-white flex items-center justify-between border-b border-gold/10">
                <div className="flex items-center space-x-2.5">
                  <div className="p-1.5 bg-gold/10 text-gold rounded-xl border border-gold/20">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-xs text-gold">Chambers Assistant</h5>
                    <div className="flex items-center text-[9px] text-gray-300">
                      <ShieldCheck className="w-3 h-3 text-gold mr-1" />
                      <span>Confidential Connection</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsChatOpen(false)}
                  className="p-1 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Chat log scroll area */}
              <div className="h-64 p-4 overflow-y-auto space-y-3 bg-gray-50/50 dark:bg-navy-dark/40 scrollbar text-[11px] sm:text-xs">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-2 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                  >
                    <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${msg.sender === 'user' ? 'bg-gold/10 text-gold' : 'bg-navy dark:bg-navy-muted text-white'}`}>
                      {msg.sender === 'user' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                    </div>
                    <div className={`p-2.5 rounded-2xl space-y-0.5 ${msg.sender === 'user' ? 'bg-gold text-navy font-medium rounded-tr-none' : 'bg-white dark:bg-navy border border-gray-100 dark:border-navy-muted/50 rounded-tl-none text-gray-600 dark:text-gray-300'}`}>
                      <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      <span className="text-[8px] opacity-60 block text-right mt-1 font-mono">{msg.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat action shortcuts */}
              <div className="px-4 py-2 bg-gray-50 dark:bg-navy-dark border-y border-gray-100 dark:border-navy-muted/30 flex flex-wrap gap-1.5">
                <button
                  onClick={() => {
                    setInputText('Corporate Incorporation');
                  }}
                  className="px-2 py-1 bg-white dark:bg-navy border border-gray-200 dark:border-navy-muted text-[9px] font-semibold text-gray-500 dark:text-gray-300 hover:border-gold rounded-full transition-all cursor-pointer"
                >
                  🏢 Incorporation
                </button>
                <button
                  onClick={() => {
                    setInputText('Debt Recovery');
                  }}
                  className="px-2 py-1 bg-white dark:bg-navy border border-gray-200 dark:border-navy-muted text-[9px] font-semibold text-gray-500 dark:text-gray-300 hover:border-gold rounded-full transition-all cursor-pointer"
                >
                  💰 Debt Recovery
                </button>
                <button
                  onClick={() => {
                    setIsChatOpen(false);
                    onOpenAppointment();
                  }}
                  className="px-2.5 py-1 bg-gold text-navy font-bold text-[9px] uppercase tracking-wider rounded-full hover:bg-gold-light transition-all cursor-pointer"
                >
                  📅 Book consult
                </button>
              </div>

              {/* Input field footer */}
              <form onSubmit={handleSendChat} className="p-3 border-t border-gray-100 dark:border-navy-muted flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Type a query (e.g. debt, property)..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-muted rounded-xl outline-none focus:border-gold"
                />
                <button
                  type="submit"
                  className="p-2 bg-navy dark:bg-gold text-white dark:text-navy hover:bg-gold dark:hover:bg-gold-light rounded-xl transition-all flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Send Message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </>
  );
}
