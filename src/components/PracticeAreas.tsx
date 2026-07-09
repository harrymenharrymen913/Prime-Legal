import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  Scale,
  Users,
  Globe,
  Home,
  Gavel,
  ShieldAlert,
  Lightbulb,
  X,
  Check,
  ArrowRight
} from 'lucide-react';
import { practiceAreas } from '../data';
import { PracticeArea } from '../types';

interface PracticeAreasProps {
  onOpenAppointment: (practiceId: string) => void;
}

// Map strings to Lucide components
const iconMap: Record<string, React.ComponentType<any>> = {
  Briefcase,
  Scale,
  Users,
  Globe,
  Home,
  Gavel,
  ShieldAlert,
  Lightbulb
};

export default function PracticeAreas({ onOpenAppointment }: PracticeAreasProps) {
  const [activeArea, setActiveArea] = useState<PracticeArea | null>(null);

  return (
    <section id="practice-areas" className="py-20 bg-gray-50 dark:bg-navy text-charcoal dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold tracking-widest text-gold uppercase">Areas of Excellence</h2>
          <h3 className="text-3xl sm:text-4xl font-serif font-bold text-navy dark:text-white">
            Specialized Legal Jurisdictions
          </h3>
          <div className="w-16 h-1 bg-gold mx-auto rounded"></div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-sans">
            Our firm delivers pristine legal engineering across multiple complex private and corporate frameworks.
          </p>
        </div>

        {/* Practice Area Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {practiceAreas.map((area) => {
            const IconComp = iconMap[area.icon] || Scale;
            return (
              <div
                key={area.id}
                className="group relative p-8 rounded-2xl bg-white dark:bg-navy-dark border border-gray-100 dark:border-navy-muted/30 hover:border-gold/50 dark:hover:border-gold/50 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Icon Block with subtle hover zoom */}
                  <div className="p-4 bg-cream/50 dark:bg-navy text-gold rounded-2xl w-fit group-hover:scale-110 group-hover:bg-gold group-hover:text-white transition-all duration-300 border border-gold/10">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h4 className="font-serif font-bold text-base text-navy dark:text-white mt-6 group-hover:text-gold transition-colors">
                    {area.title}
                  </h4>
                  
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 leading-relaxed line-clamp-3 font-sans">
                    {area.shortDescription}
                  </p>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => setActiveArea(area)}
                    className="text-xs font-semibold uppercase tracking-wider text-gold hover:text-gold-light inline-flex items-center group cursor-pointer transition-colors"
                  >
                    Learn More <ArrowRight className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Practice Area Details Modal Overlay */}
        <AnimatePresence>
          {activeArea && (
            <motion.div
              id="practice-detail-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/90 overlay-blur"
              onClick={(e) => {
                if (e.target === e.currentTarget) setActiveArea(null);
              }}
            >
              <motion.div
                id="practice-detail-container"
                initial={{ scale: 0.95, y: 15, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 15, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="w-full max-w-xl bg-white dark:bg-navy border border-gray-100 dark:border-navy-muted rounded-2xl shadow-2xl overflow-hidden"
              >
                {/* Header banner */}
                <div className="relative p-6 bg-navy text-white flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-gold/15 text-gold rounded-xl border border-gold/20">
                      {(() => {
                        const Icon = iconMap[activeArea.icon] || Scale;
                        return <Icon className="w-5 h-5" />;
                      })()}
                    </div>
                    <div>
                      <h4 className="text-lg font-serif font-bold text-gold leading-tight">{activeArea.title}</h4>
                      <p className="text-[10px] text-gray-300 uppercase tracking-widest mt-0.5">Jurisdiction Specialty</p>
                    </div>
                  </div>
                  <button
                    id="close-practice-modal"
                    onClick={() => setActiveArea(null)}
                    className="p-1.5 rounded-full text-gray-300 hover:text-gold hover:bg-navy-muted/50 transition-all cursor-pointer"
                    aria-label="Close detailed modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Body details */}
                <div className="p-6 space-y-5 text-charcoal dark:text-white max-h-[65vh] overflow-y-auto scrollbar">
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold text-gold uppercase tracking-wider">Practice Overview</h5>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
                      {activeArea.longDescription}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h5 className="text-xs font-bold text-gold uppercase tracking-wider">Bespoke Services Rendered</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeArea.keyServices.map((srv, idx) => (
                        <div key={idx} className="flex items-start text-xs text-gray-700 dark:text-gray-300">
                          <Check className="w-4 h-4 text-gold mr-2 shrink-0 mt-0.5" />
                          <span>{srv}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer action */}
                <div className="bg-gray-50 dark:bg-navy-dark p-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-gray-100 dark:border-navy-muted/30">
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 font-sans">
                    * Confidentially protected under counselor privilege.
                  </span>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <button
                      id="practice-modal-close"
                      onClick={() => setActiveArea(null)}
                      className="w-1/2 sm:w-auto px-4 py-2 border border-gray-200 dark:border-navy-muted text-gray-500 dark:text-gray-300 hover:text-gold hover:border-gold rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Close
                    </button>
                    <button
                      id="practice-modal-book"
                      onClick={() => {
                        setActiveArea(null);
                        onOpenAppointment(activeArea.id);
                      }}
                      className="w-1/2 sm:w-auto px-5 py-2.5 gold-gradient hover:gold-gradient-hover text-white rounded-full text-[11px] font-semibold uppercase tracking-wider shadow-md transition-all cursor-pointer"
                    >
                      Book Counsel
                    </button>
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
