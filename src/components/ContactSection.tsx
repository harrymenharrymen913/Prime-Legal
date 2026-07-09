import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Please provide your full name.';
    if (!formData.email.trim()) {
      tempErrors.email = 'Please provide your corporate email.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Please provide your phone number.';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Please specify a consultation subject.';
    if (!formData.message.trim()) tempErrors.message = 'Please input a brief message of your legal case.';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    // Simulate premium legal server communication
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      // Clear success notification after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    }, 1500); // local mock timeout
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-navy-dark text-charcoal dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold tracking-widest text-gold uppercase">Confidential Engagement</h2>
          <h3 className="text-3xl sm:text-4xl font-serif font-bold text-navy dark:text-white">
            Establish Contact with Counsel
          </h3>
          <div className="w-16 h-1 bg-gold mx-auto rounded"></div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-sans">
            Have a complex corporate litigation, debt recovery, or property case? Speak to a managing partner in absolute confidence.
          </p>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT SIDE: Map Embed & Office Details (5/12) */}
          <div className="lg:col-span-5 space-y-8">
            {/* Interactive Map card */}
            <div className="relative rounded-2xl overflow-hidden border border-gray-100 dark:border-navy-muted/40 shadow-xl bg-gray-100 aspect-video lg:aspect-square max-h-[400px]">
              <iframe
                src="https://maps.google.com/maps?q=5.9502792,10.1458749&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location Map of Prime Legal"
              ></iframe>
            </div>

            {/* Structured contact coordinates cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-cream/30 dark:bg-navy border border-gray-100 dark:border-navy-muted/30 rounded-xl space-y-2 flex flex-col justify-between">
                <div className="flex items-center text-gold space-x-2">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <h5 className="font-serif font-bold text-xs uppercase tracking-wide">Main Chambers</h5>
                </div>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                  Prime Legal, City Chemist, Bamenda, Cameroon.
                </p>
              </div>

              <div className="p-4 bg-cream/30 dark:bg-navy border border-gray-100 dark:border-navy-muted/30 rounded-xl space-y-2 flex flex-col justify-between">
                <div className="flex items-center text-gold space-x-2">
                  <Clock className="w-4 h-4 shrink-0" />
                  <h5 className="font-serif font-bold text-xs uppercase tracking-wide">Office Hours</h5>
                </div>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                  Monday — Friday<br />08:00 AM — 06:00 PM (GMT+1)<br />
                  <span className="text-gold font-medium">Liaison: Cameroon Office active</span>
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Modern Contact Form (7/12) */}
          <div className="lg:col-span-7 bg-cream/10 dark:bg-navy p-6 sm:p-10 rounded-3xl border border-gray-100 dark:border-navy-muted/30 shadow-xl relative overflow-hidden">
            
            {/* Ambient decorative border line */}
            <div className="absolute top-0 left-0 right-0 h-1.5 gold-gradient"></div>

            <h4 className="text-lg font-serif font-bold text-navy dark:text-gold mb-6">
              Initiate Legal Inquiry
            </h4>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">Full Name</label>
                  <input
                    type="text"
                    placeholder="Adv. Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-3 text-xs bg-white dark:bg-navy-dark border rounded-xl outline-none transition-all focus:border-gold dark:focus:border-gold ${errors.name ? 'border-red-500' : 'border-gray-200 dark:border-navy-muted/60'}`}
                  />
                  {errors.name && <span className="text-[10px] text-red-500 font-medium flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" /> {errors.name}</span>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">Email Address</label>
                  <input
                    type="email"
                    placeholder="client@yourfirm.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-3 text-xs bg-white dark:bg-navy-dark border rounded-xl outline-none transition-all focus:border-gold dark:focus:border-gold ${errors.email ? 'border-red-500' : 'border-gray-200 dark:border-navy-muted/60'}`}
                  />
                  {errors.email && <span className="text-[10px] text-red-500 font-medium flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" /> {errors.email}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+237 670 123 456"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-3 text-xs bg-white dark:bg-navy-dark border rounded-xl outline-none transition-all focus:border-gold dark:focus:border-gold ${errors.phone ? 'border-red-500' : 'border-gray-200 dark:border-navy-muted/60'}`}
                  />
                  {errors.phone && <span className="text-[10px] text-red-500 font-medium flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" /> {errors.phone}</span>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">Subject</label>
                  <input
                    type="text"
                    placeholder="E.g. Corporate Debt Recovery"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={`w-full px-4 py-3 text-xs bg-white dark:bg-navy-dark border rounded-xl outline-none transition-all focus:border-gold dark:focus:border-gold ${errors.subject ? 'border-red-500' : 'border-gray-200 dark:border-navy-muted/60'}`}
                  />
                  {errors.subject && <span className="text-[10px] text-red-500 font-medium flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" /> {errors.subject}</span>}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">Message & Case Overview</label>
                <textarea
                  rows={4}
                  placeholder="Summarize the core contractual default, corporate restructuring timeline, or litigation status in a few sentences..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`w-full px-4 py-3 text-xs bg-white dark:bg-navy-dark border rounded-xl outline-none transition-all focus:border-gold dark:focus:border-gold resize-none ${errors.message ? 'border-red-500' : 'border-gray-200 dark:border-navy-muted/60'}`}
                ></textarea>
                {errors.message && <span className="text-[10px] text-red-500 font-medium flex items-center mt-1"><AlertCircle className="w-3 h-3 mr-1" /> {errors.message}</span>}
              </div>

              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-500/30 rounded-xl text-green-700 dark:text-green-300 text-xs flex items-center gap-2.5"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                    <div>
                      <p className="font-bold">Message Lodged Successfully</p>
                      <p className="text-[10px] opacity-90 mt-0.5">We will review your inquiry and phone you within 2 business hours. Privilege applies.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-2">
                <button
                  id="submit-contact-form-btn"
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 gold-gradient hover:gold-gradient-hover text-white rounded-xl font-bold uppercase tracking-wider text-xs shadow-md transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-75 cursor-pointer"
                >
                  {submitting ? (
                    <span className="flex items-center space-x-2">
                      <i className="fa-solid fa-circle-notch animate-spin mr-1.5"></i>
                      <span>Verifying Security...</span>
                    </span>
                  ) : (
                    <span className="flex items-center space-x-2">
                      <Send className="w-4 h-4 mr-1" />
                      <span>Transmit Private Message</span>
                    </span>
                  )}
                </button>
              </div>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
