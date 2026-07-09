import { CheckCircle, ShieldAlert, Award, HelpingHand } from 'lucide-react';
// @ts-ignore
import aboutImg from '../assets/images/regenerated_image_1783532596206.jpg';

export default function AboutSection() {
  const featureCards = [
    {
      title: 'Experienced Attorneys',
      description: 'Our trial veterans bring unmatched courtroom advocacy and transaction intelligence to every case.',
      icon: Award
    },
    {
      title: 'Confidential Representation',
      description: 'Your trade secrets, legal positions, and strategic initiatives are locked under absolute privilege.',
      icon: ShieldAlert
    },
    {
      title: 'Client-Focused Service',
      description: 'We listen intently, align our tactics with your bottom line, and stay responsive 24/7.',
      icon: HelpingHand
    },
    {
      title: 'Proven Results',
      description: 'A stellar record of recovery, successful regulatory filings, and enterprise-protecting victories.',
      icon: CheckCircle
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-navy-dark text-charcoal dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-semibold tracking-widest text-gold uppercase">Enterprise Integrity</h2>
          <h3 className="text-3xl sm:text-4xl font-serif font-bold text-navy dark:text-white leading-tight">
            Why choose Prime Legal Law Firm
          </h3>
          <div className="w-16 h-1 bg-gold mx-auto rounded"></div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Office Boardroom image */}
          <div className="relative group rounded-2xl overflow-hidden shadow-2xl">
            {/* Elegant overlay accents */}
            <div className="absolute inset-0 bg-navy/20 dark:bg-navy-dark/40 group-hover:bg-transparent transition-all duration-300"></div>
            <img
              src={aboutImg}
              alt="Liaison Office of Ibukun Ade & Associates"
              referrerPolicy="no-referrer"
              className="w-full h-[350px] sm:h-[450px] object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            {/* floating gold stamp badge */}
            <div className="absolute bottom-6 left-6 bg-navy text-white border border-gold/40 p-4 rounded-xl hidden sm:block">
              <p className="font-serif text-2xl font-bold text-gold text-center">25+</p>
              <p className="text-[10px] tracking-widest uppercase text-gray-300">Years of Advocacy</p>
            </div>
          </div>

          {/* Right Column - Legal Copy and Capabilities Tag-pill list */}
          <div className="space-y-6">
            <h4 className="text-xl font-serif font-semibold text-navy dark:text-gold">
              Safeguarding Capital. Resolving High-Stakes Conflicts.
            </h4>
            <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
              <p>
                Prime Legal Law Firm is a client-focused legal practice dedicated to providing reliable, strategic, and results-driven legal services for individuals, businesses, and organizations. Built on the principles of integrity, professionalism, and excellence, the firm offers practical legal solutions tailored to each client's unique needs.
              </p>
              <p>
                Our experienced attorneys provide comprehensive legal representation across a wide range of practice areas, including corporate and commercial law, civil litigation, real estate transactions, family law, employment law, contract drafting and review, estate planning, intellectual property, and dispute resolution. Whether guiding clients through complex business matters or advocating for their rights in court, we are committed to delivering exceptional legal counsel with transparency and care.
              </p>
              <p>
                At Prime Legal Law Firm, we believe that every client deserves personalized attention, clear communication, and strong legal advocacy. We take the time to understand your objectives, explain your legal options, and develop effective strategies designed to achieve the best possible outcomes.
              </p>
              <p>
                With a reputation for integrity, meticulous preparation, and unwavering dedication, Prime Legal Law Firm is a trusted legal partner for clients seeking dependable representation and long-term legal support. Our mission is to protect your interests, resolve your legal challenges efficiently, and help you move forward with confidence.
              </p>
            </div>

            {/* Core Specialties Pills */}
            <div className="space-y-3">
              <h5 className="text-xs font-bold uppercase tracking-wider text-gold">Core Jurisdictions & Capabilities:</h5>
              <div className="flex flex-wrap gap-2">
                {[
                  'Conflict Resolution',
                  'Debt Recovery Services',
                  'Litigation',
                  'Regulatory Filings',
                  'Legal Advisory',
                  'Property/Facility Management',
                  'Corporate Incorporations & Post-Incorporation Amendments',
                  'Legal Problem Solving'
                ].map((cap, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-semibold bg-gray-50 dark:bg-navy border border-gray-100 dark:border-navy-muted/50 text-navy-light dark:text-gray-200 px-3 py-1.5 rounded-full shadow-sm hover:border-gold/50 transition-colors"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Four Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {featureCards.map((feat, idx) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-cream/40 dark:bg-navy border border-gray-100 dark:border-navy-muted/30 hover:border-gold/50 dark:hover:border-gold/50 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 bg-white dark:bg-navy-dark text-gold border border-gold/10 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif font-bold text-base text-navy dark:text-white mt-4 group-hover:text-gold transition-colors">
                    {feat.title}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
                {/* Micro gold indicator */}
                <div className="w-0 group-hover:w-8 h-[2px] bg-gold mt-4 transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
