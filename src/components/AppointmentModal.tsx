import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Mail, Phone, MessageSquare, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { practiceAreas } from '../data';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPracticeId?: string;
}

type Step = 'details' | 'schedule' | 'success';

export default function AppointmentModal({ isOpen, onClose, initialPracticeId = '' }: AppointmentModalProps) {
  const [step, setStep] = useState<Step>('details');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    practiceArea: initialPracticeId || 'corporate-law',
    date: '',
    time: '09:00',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset states when open/close changes
  useEffect(() => {
    if (isOpen) {
      setStep('details');
      setFormData({
        name: '',
        email: '',
        phone: '',
        practiceArea: initialPracticeId || 'corporate-law',
        date: '',
        time: '09:00',
        notes: '',
      });
      setErrors({});
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, initialPracticeId]);

  const validateDetails = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required.';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required.';
    } else if (formData.phone.length < 7) {
      tempErrors.phone = 'Please enter a valid phone number.';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const validateSchedule = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.date) {
      tempErrors.date = 'Consultation date is required.';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        tempErrors.date = 'Appointments cannot be scheduled in the past.';
      }
      // Disable weekends
      const day = selectedDate.getDay();
      if (day === 0 || day === 6) {
        tempErrors.date = 'We only conduct consultations on business days (Mon - Fri).';
      }
    }
    if (!formData.time) tempErrors.time = 'Preferred time slot is required.';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleNext = () => {
    if (validateDetails()) {
      setStep('schedule');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateSchedule()) {
      setStep('success');
    }
  };

  const selectedPractice = practiceAreas.find(p => p.id === formData.practiceArea);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="appointment-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/90 overlay-blur"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            id="appointment-modal-container"
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full max-w-xl bg-white dark:bg-navy border border-gray-100 dark:border-navy-muted rounded-2xl shadow-2xl overflow-hidden text-charcoal dark:text-white"
          >
            {/* Header */}
            <div className="relative flex items-center justify-between p-6 bg-navy text-white">
              <div>
                <h3 className="text-xl font-serif font-bold text-gold">Schedule Consultation</h3>
                <p className="text-xs text-gray-300 mt-1">Premium Bespoke Legal Engineering</p>
              </div>
              <button
                id="close-appointment-modal-btn"
                onClick={onClose}
                className="p-1 rounded-full text-gray-300 hover:text-gold hover:bg-navy-muted/50 transition-all cursor-pointer"
                aria-label="Close scheduler"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Stepper indicators */}
            {step !== 'success' && (
              <div className="flex items-center justify-center space-x-4 py-4 bg-gray-50 dark:bg-navy-dark border-b border-gray-100 dark:border-navy-muted/40 text-xs">
                <span className={`font-semibold flex items-center ${step === 'details' ? 'text-gold' : 'text-gray-400'}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center border mr-1.5 ${step === 'details' ? 'border-gold bg-gold/10' : 'border-gray-300'}`}>1</span>
                  Your Details
                </span>
                <span className="w-8 h-[1px] bg-gray-200 dark:bg-navy-muted"></span>
                <span className={`font-semibold flex items-center ${step === 'schedule' ? 'text-gold' : 'text-gray-400'}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center border mr-1.5 ${step === 'schedule' ? 'border-gold bg-gold/10' : 'border-gray-300'}`}>2</span>
                  Calendar & Service
                </span>
              </div>
            )}

            {/* Form body */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                {step === 'details' && (
                  <motion.div
                    key="step-details"
                    initial={{ x: -15, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 15, opacity: 0 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          required
                          placeholder="Hon. John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-navy-dark border rounded-xl outline-none text-sm transition-all focus:border-gold dark:focus:border-gold ${errors.name ? 'border-red-500' : 'border-gray-200 dark:border-navy-muted'}`}
                        />
                      </div>
                      {errors.name && <span className="text-[11px] text-red-500 mt-1 block font-medium">{errors.name}</span>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                          <input
                            type="email"
                            required
                            placeholder="client@corporate.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-navy-dark border rounded-xl outline-none text-sm transition-all focus:border-gold dark:focus:border-gold ${errors.email ? 'border-red-500' : 'border-gray-200 dark:border-navy-muted'}`}
                          />
                        </div>
                        {errors.email && <span className="text-[11px] text-red-500 mt-1 block font-medium">{errors.email}</span>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Phone Number</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                          <input
                            type="tel"
                            required
                            placeholder="+237 6XX XXX XXX"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-navy-dark border rounded-xl outline-none text-sm transition-all focus:border-gold dark:focus:border-gold ${errors.phone ? 'border-red-500' : 'border-gray-200 dark:border-navy-muted'}`}
                          />
                        </div>
                        {errors.phone && <span className="text-[11px] text-red-500 mt-1 block font-medium">{errors.phone}</span>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Brief Legal Challenge Notes</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                        <textarea
                          placeholder="Outline contract revisions, debt recovery scale, or regulatory dispute terms..."
                          rows={3}
                          value={formData.notes}
                          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-muted rounded-xl outline-none text-sm focus:border-gold dark:focus:border-gold resize-none"
                        ></textarea>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        id="appointment-next-step-btn"
                        onClick={handleNext}
                        className="w-full py-3.5 gold-gradient hover:gold-gradient-hover text-white rounded-xl font-semibold tracking-wider text-xs uppercase shadow-md flex items-center justify-center group cursor-pointer transition-all duration-300"
                      >
                        Proceed to Calendar <ArrowRight className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 'schedule' && (
                  <motion.div
                    key="step-schedule"
                    initial={{ x: 15, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -15, opacity: 0 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Select Practice Area Of Consultation</label>
                      <select
                        value={formData.practiceArea}
                        onChange={(e) => setFormData({ ...formData, practiceArea: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-muted rounded-xl outline-none text-sm focus:border-gold dark:focus:border-gold cursor-pointer"
                      >
                        {practiceAreas.map((p) => (
                          <option key={p.id} value={p.id}>{p.title}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Consultation Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-gold" />
                          <input
                            type="date"
                            required
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-navy-dark border rounded-xl outline-none text-sm transition-all focus:border-gold dark:focus:border-gold ${errors.date ? 'border-red-500' : 'border-gray-200 dark:border-navy-muted'}`}
                          />
                        </div>
                        {errors.date && <span className="text-[11px] text-red-500 mt-1 block font-medium leading-tight">{errors.date}</span>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Preferred Time Slot</label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-3.5 w-4 h-4 text-gold" />
                          <select
                            value={formData.time}
                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-navy-dark border border-gray-200 dark:border-navy-muted rounded-xl outline-none text-sm focus:border-gold dark:focus:border-gold cursor-pointer"
                          >
                            <option value="09:00">09:00 AM — Morning Counsel</option>
                            <option value="11:00">11:00 AM — Midday Advisory</option>
                            <option value="14:00">02:00 PM — Litigation Review</option>
                            <option value="16:00">04:00 PM — Partnership Review</option>
                          </select>
                        </div>
                        {errors.time && <span className="text-[11px] text-red-500 mt-1 block font-medium">{errors.time}</span>}
                      </div>
                    </div>

                    <div className="p-3 bg-cream dark:bg-navy-dark border border-gold/20 dark:border-gold/10 rounded-xl text-xs text-gray-600 dark:text-gray-300 flex items-start">
                      <Clock className="w-4.5 h-4.5 text-gold mr-2 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-gold">Corporate Legal Commitment</p>
                        <p className="mt-0.5">Your requested slot is pending partner availability. A legal administrator will phone or email you within 2 business hours to finalize.</p>
                      </div>
                    </div>

                    <div className="flex gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep('details')}
                        className="w-1/3 py-3.5 border border-gray-200 dark:border-navy-muted text-gray-500 dark:text-gray-300 hover:border-gold dark:hover:border-gold hover:text-gold rounded-xl font-semibold text-xs uppercase tracking-wider flex items-center justify-center transition-all cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4 mr-1.5" /> Back
                      </button>
                      <button
                        id="appointment-submit-btn"
                        onClick={handleSubmit}
                        className="w-2/3 py-3.5 gold-gradient hover:gold-gradient-hover text-white rounded-xl font-semibold tracking-wider text-xs uppercase shadow-md flex items-center justify-center transition-all cursor-pointer"
                      >
                        Request Consultation
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 'success' && (
                  <motion.div
                    key="step-success"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-6 space-y-4"
                  >
                    <CheckCircle2 className="w-16 h-16 text-gold mx-auto animate-bounce" />
                    <div>
                      <h4 className="text-xl font-serif font-bold text-navy dark:text-white">Consultation Requested</h4>
                      <p className="text-sm text-gold font-medium mt-1">Ref ID: CAD-2026-{(Math.random() * 10000).toFixed(0)}</p>
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-navy-dark border border-gray-100 dark:border-navy-muted/50 rounded-xl p-4 text-left max-w-sm mx-auto text-xs space-y-2">
                      <p className="text-gray-500 dark:text-gray-400"><strong className="text-charcoal dark:text-white">Client:</strong> {formData.name}</p>
                      <p className="text-gray-500 dark:text-gray-400"><strong className="text-charcoal dark:text-white">Practice:</strong> {selectedPractice?.title}</p>
                      <p className="text-gray-500 dark:text-gray-400"><strong className="text-charcoal dark:text-white">Date:</strong> {formData.date}</p>
                      <p className="text-gray-500 dark:text-gray-400"><strong className="text-charcoal dark:text-white">Time:</strong> {formData.time === '09:00' ? '09:00 AM' : formData.time === '11:00' ? '11:00 AM' : formData.time === '14:00' ? '02:00 PM' : '04:00 PM'}</p>
                    </div>

                    <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
                      A confirmation email has been dispatched to <strong className="text-charcoal dark:text-white">{formData.email}</strong>. Principal Counsel's administrator will contact you shortly to confirm the appointment.
                    </p>

                    <div className="pt-2">
                      <button
                        id="appointment-success-done-btn"
                        onClick={onClose}
                        className="px-6 py-3 border-2 border-gold text-gold hover:bg-gold hover:text-white rounded-full font-semibold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer"
                      >
                        Done & Close
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
