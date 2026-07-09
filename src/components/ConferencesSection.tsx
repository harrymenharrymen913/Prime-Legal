import { Landmark, Calendar, MapPin, Sparkles, Trophy } from 'lucide-react';

export default function ConferencesSection() {
  const conferencesList = [
    {
      title: 'West African Commercial Arbitration Summit 2026',
      role: 'Keynote Speaker',
      topic: 'Strategic Commercial Debt Recovery Jurisprudence: Enforcement Without Litigation',
      location: 'Grand Ballroom, Intercontinental Chambers, Lagos',
      date: 'August 14, 2026',
      badge: 'Arbitration'
    },
    {
      title: 'Pan-African Corporate Governance & Filings Masterclass',
      role: 'Principal Panelist',
      topic: 'Post-Incorporation Amendments and Fiduciary Liability in Multinational Sub-Branches',
      location: 'Transcorp Hilton, Abuja, Nigeria',
      date: 'September 28, 2026',
      badge: 'Corporate Law'
    },
    {
      title: 'International Real Estate Asset Integrity & Management Seminar',
      role: 'Session Moderator',
      topic: 'Mitigating Structural Covenants and Landlord Liabilities in Luxury Facility Agreements',
      location: 'Ikeja Commerce Hall, Allen Avenue Roundabout, Lagos',
      date: 'October 19, 2026',
      badge: 'Property Law'
    }
  ];

  return (
    <section id="conferences" className="py-20 bg-gray-50 dark:bg-navy text-charcoal dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold tracking-widest text-gold uppercase">Thought Leadership</h2>
          <h3 className="text-3xl sm:text-4xl font-serif font-bold text-navy dark:text-white">
            Conferences & Lectures
          </h3>
          <div className="w-16 h-1 bg-gold mx-auto rounded"></div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-sans">
            Managing Partner Ibukun Adeboye regularly chairs high-profile panels, shaping the legislative future of West and Central African enterprise law.
          </p>
        </div>

        {/* Conferences Timeline Board Grid */}
        <div className="space-y-6">
          {conferencesList.map((conf, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-navy-dark border border-gray-100 dark:border-navy-muted/30 hover:border-gold/50 dark:hover:border-gold/50 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 group"
            >
              
              {/* Left Side Info Blocks */}
              <div className="space-y-3 lg:max-w-2xl">
                
                {/* Category and speaker role badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest bg-gold/10 text-gold px-2.5 py-1 rounded border border-gold/20">
                    {conf.badge}
                  </span>
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-navy-muted dark:text-gray-400 flex items-center">
                    <Trophy className="w-3 h-3 text-gold mr-1.5" />
                    Role: {conf.role}
                  </span>
                </div>

                <h4 className="text-base sm:text-lg font-serif font-bold text-navy dark:text-white group-hover:text-gold transition-colors leading-snug">
                  {conf.title}
                </h4>

                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
                  <span className="font-semibold text-gold">Presentation Topic:</span> {conf.topic}
                </p>

                {/* Date and Location indicators */}
                <div className="flex flex-wrap items-center gap-4 text-[10px] text-gray-400 dark:text-gray-500 pt-1 font-mono">
                  <span className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1.5 text-gold" />
                    {conf.date}
                  </span>
                  <span className="flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1.5 text-gold" />
                    {conf.location}
                  </span>
                </div>

              </div>

              {/* Right Side Call-To-Action Registration */}
              <div className="w-full lg:w-auto shrink-0 pt-2 lg:pt-0">
                <a
                  href="#contact"
                  className="w-full lg:w-auto inline-block text-center px-6 py-3 border border-navy dark:border-gold hover:bg-navy dark:hover:bg-gold text-navy dark:text-gold hover:text-white dark:hover:text-navy text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300"
                >
                  Request Delegate Seat
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Live streaming advisory card */}
        <div className="mt-12 p-5 rounded-2xl bg-cream dark:bg-navy-dark border border-gold/20 dark:border-gold/10 text-xs text-gray-600 dark:text-gray-300 flex items-center justify-between flex-col sm:flex-row gap-4">
          <div className="flex items-center space-x-3 text-left">
            <div className="p-2.5 bg-gold/10 text-gold rounded-xl shrink-0">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <p className="font-serif font-bold text-navy dark:text-white text-sm">International Client Stream</p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">All masterclass lectures are broadcast live to our registered retainer clients with full privilege encryptions.</p>
            </div>
          </div>
          <a
            href="#contact"
            className="flex items-center space-x-1.5 text-xs text-gold font-bold uppercase tracking-widest hover:text-gold-light transition-colors shrink-0 whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-gold animate-pulse" />
            <span>Configure Client Stream</span>
          </a>
        </div>

      </div>
    </section>
  );
}
