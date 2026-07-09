import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Linkedin, Phone, GraduationCap, Gavel, Award, Sparkles } from 'lucide-react';
import { principalAttorney } from '../data';

export default function AttorneySection() {
  // Use professional poses based on the uploaded files
  const poses = [
    { id: 'cross', label: 'Trial Litigation', img: principalAttorney.images.greyCrossed, desc: 'Relentless defense stance with crossed arms resolve' },
    { id: 'blue', label: 'Courtroom Advocacy', img: principalAttorney.images.blueSuit, desc: 'Trial presence in custom navy three-piece attire' },
    { id: 'think', label: 'Strategic Counsel', img: principalAttorney.images.greyThinking, desc: 'Analytical advisory posture in tailored charcoal slate' }
  ];

  const [activePoseIdx, setActivePoseIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'education' | 'admissions' | 'memberships'>('education');

  return (
    <section id="attorneys" className="py-20 bg-white dark:bg-navy-dark text-charcoal dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold tracking-widest text-gold uppercase">Elite Legal Minds</h2>
          <h3 className="text-3xl sm:text-4xl font-serif font-bold text-navy dark:text-white">
            Meet Our Managing Partner
          </h3>
          <div className="w-16 h-1 bg-gold mx-auto rounded"></div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-sans">
            Direct courtroom experience coupled with meticulous corporate planning.
          </p>
        </div>

        {/* Master Advocate Profile Board Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-cream/30 dark:bg-navy p-6 sm:p-10 rounded-3xl border border-gray-100 dark:border-navy-muted/30 shadow-xl">
          
          {/* LEFT SIDE: Interactive Portrait Board (5/12) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* The Active Portrait Stage */}
            <div className="relative group aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-gold/10 bg-navy">
              {/* Subtle gold spotlight backdrop glow */}
              <div className="absolute inset-0 bg-radial-gradient from-gold/10 to-transparent pointer-events-none"></div>
              
              <AnimatePresence mode="wait">
                <motion.img
                  key={poses[activePoseIdx].id}
                  src={poses[activePoseIdx].img}
                  alt={`${principalAttorney.name} - ${poses[activePoseIdx].label}`}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover object-center transform transition-transform duration-500 group-hover:scale-102"
                />
              </AnimatePresence>

              {/* Float info caption overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-navy-dark via-navy-dark/60 to-transparent text-white">
                <div className="flex items-center space-x-1.5 text-gold text-[10px] font-mono tracking-widest uppercase">
                  <Sparkles className="w-3 h-3 animate-pulse" />
                  <span>Interactive Pose: {poses[activePoseIdx].label}</span>
                </div>
                <p className="text-[10px] text-gray-300 italic mt-0.5">{poses[activePoseIdx].desc}</p>
              </div>
            </div>

            {/* Pose Controller Selector buttons */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block text-center">
                Toggle Advocate&apos;s Legal Pose
              </span>
              <div className="grid grid-cols-3 gap-2">
                {poses.map((pose, idx) => (
                  <button
                    key={pose.id}
                    onClick={() => setActivePoseIdx(idx)}
                    className={`px-2 py-2.5 rounded-xl border text-[10px] font-semibold uppercase tracking-wider text-center transition-all duration-300 cursor-pointer ${
                      activePoseIdx === idx
                        ? 'bg-navy dark:bg-gold text-white dark:text-navy border-gold shadow-md scale-[1.02]'
                        : 'bg-white dark:bg-navy-dark text-gray-600 dark:text-gray-300 border-gray-100 dark:border-navy-muted/50 hover:border-gold/50'
                    }`}
                  >
                    {pose.id === 'blue' ? '👔 Blue Suit' : pose.id === 'think' ? '🧠 Strategic' : '⚖️ Relentless'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Rich Professional Records (7/12) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Name, Title, and Badges */}
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-gold/10 border border-gold/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-gold">
                Founder & Principal Partner
              </div>
              <h4 className="text-3xl font-serif font-extrabold text-navy dark:text-white tracking-tight">
                {principalAttorney.name}
              </h4>
              <p className="text-xs uppercase tracking-wider text-gold font-semibold">
                {principalAttorney.position}
              </p>
            </div>

            {/* Bios */}
            <div className="space-y-3 font-sans text-sm">
              <p className="font-medium text-navy dark:text-gray-200 border-l-2 border-gold pl-4 italic">
                &quot;{principalAttorney.bio}&quot;
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-xs sm:text-sm">
                {principalAttorney.longBio}
              </p>
            </div>

            {/* Navigation Tabs for Education, Admissions, Memberships */}
            <div className="space-y-4">
              <div className="flex border-b border-gray-200 dark:border-navy-muted/40">
                <button
                  onClick={() => setActiveTab('education')}
                  className={`py-2 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                    activeTab === 'education'
                      ? 'border-gold text-gold'
                      : 'border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
                  }`}
                >
                  Education
                </button>
                <button
                  onClick={() => setActiveTab('admissions')}
                  className={`py-2 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                    activeTab === 'admissions'
                      ? 'border-gold text-gold'
                      : 'border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
                  }`}
                >
                  Admissions
                </button>
                <button
                  onClick={() => setActiveTab('memberships')}
                  className={`py-2 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                    activeTab === 'memberships'
                      ? 'border-gold text-gold'
                      : 'border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
                  }`}
                >
                  Memberships
                </button>
              </div>

              {/* Tab Display Screen */}
              <div className="min-h-[140px] bg-white dark:bg-navy-dark/50 border border-gray-100 dark:border-navy-muted/30 p-5 rounded-2xl">
                <AnimatePresence mode="wait">
                  {activeTab === 'education' && (
                    <motion.div
                      key="edu"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-3"
                    >
                      {principalAttorney.education.map((edu, i) => (
                        <div key={i} className="flex items-start text-xs text-gray-600 dark:text-gray-300">
                          <GraduationCap className="w-4 h-4 text-gold mr-3 shrink-0 mt-0.5" />
                          <span>{edu}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === 'admissions' && (
                    <motion.div
                      key="adm"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-3"
                    >
                      {principalAttorney.admissions.map((adm, i) => (
                        <div key={i} className="flex items-start text-xs text-gray-600 dark:text-gray-300">
                          <Gavel className="w-4 h-4 text-gold mr-3 shrink-0 mt-0.5" />
                          <span>{adm}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === 'memberships' && (
                    <motion.div
                      key="mem"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-3"
                    >
                      {principalAttorney.memberships.map((mem, i) => (
                        <div key={i} className="flex items-start text-xs text-gray-600 dark:text-gray-300">
                          <Award className="w-4 h-4 text-gold mr-3 shrink-0 mt-0.5" />
                          <span>{mem}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Quick Contact and Social Handles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100 dark:border-navy-muted/20 text-xs">
              <a
                href={`mailto:${principalAttorney.email}`}
                className="flex items-center text-gray-500 hover:text-gold dark:text-gray-400 dark:hover:text-gold transition-colors"
              >
                <Mail className="w-4 h-4 text-gold mr-2.5 shrink-0" />
                <span className="truncate">{principalAttorney.email}</span>
              </a>
              <a
                href={principalAttorney.linkedin}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center text-gray-500 hover:text-gold dark:text-gray-400 dark:hover:text-gold transition-colors"
              >
                <Linkedin className="w-4 h-4 text-gold mr-2.5 shrink-0" />
                <span>LinkedIn Directory</span>
              </a>
              <a
                href={`tel:${principalAttorney.phone.replace(/\s+/g, '')}`}
                className="flex items-center text-gray-500 hover:text-gold dark:text-gray-400 dark:hover:text-gold transition-colors"
              >
                <Phone className="w-4 h-4 text-gold mr-2.5 shrink-0" />
                <span>{principalAttorney.phone}</span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
