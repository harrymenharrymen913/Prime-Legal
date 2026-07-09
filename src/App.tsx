import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import AboutSection from './components/AboutSection';
import PracticeAreas from './components/PracticeAreas';
import AttorneySection from './components/AttorneySection';
import StatsSection from './components/StatsSection';
import ConferencesSection from './components/ConferencesSection';
import Testimonials from './components/Testimonials';
import LatestArticles from './components/LatestArticles';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingElements from './components/FloatingElements';
import AppointmentModal from './components/AppointmentModal';
import SearchPopup from './components/SearchPopup';
import CookieConsent from './components/CookieConsent';
import NewsletterPopup from './components/NewsletterPopup';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedPracticeId, setSelectedPracticeId] = useState('');
  const [openArticleId, setOpenArticleId] = useState<string | null>(null);

  // Synch Dark/Light mode theme with HTML document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle opening appointment modal for a specific practice area
  const handleOpenAppointment = (practiceId = '') => {
    setSelectedPracticeId(practiceId);
    setAppointmentOpen(true);
  };

  // Handle direct navigation to and opening of a search article
  const handleOpenArticleDirect = (articleId: string) => {
    setOpenArticleId(articleId);
    const blogSec = document.getElementById('blog');
    if (blogSec) {
      blogSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle direct navigation to a practice area modal
  const handleOpenPracticeDirect = (practiceId: string) => {
    const practiceSec = document.getElementById('practice-areas');
    if (practiceSec) {
      practiceSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen bg-white dark:bg-navy-dark text-charcoal dark:text-white transition-colors duration-300 font-sans`}>
      
      {/* 1. SITE STICKY NAVIGATION */}
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAppointment={() => handleOpenAppointment('')}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* 2. DYNAMIC HERO STAGE */}
      <main>
        
        {/* Hero Image Carousel Slider */}
        <HeroSlider onOpenAppointment={() => handleOpenAppointment('')} />

        {/* Corporate Firm Narrative */}
        <AboutSection />

        {/* Practice Areas Specialities */}
        <PracticeAreas onOpenAppointment={handleOpenAppointment} />

        {/* Attorneys Portfolio Card */}
        <AttorneySection />

        {/* Enterprise Progress Stats counters */}
        <StatsSection />

        {/* High-Profile Conferences Timeline */}
        <ConferencesSection />

        {/* Testimonials Slideshow */}
        <Testimonials />

        {/* Blog Articles Insights */}
        <LatestArticles
          onOpenArticleId={openArticleId}
          onClearArticleId={() => setOpenArticleId(null)}
        />

        {/* Frequently Asked Questions */}
        <FAQSection />

        {/* Contact Chambers Form and Interactive Maps */}
        <ContactSection />

      </main>

      {/* 3. SITE FOOTER SECTION */}
      <Footer
        onOpenAppointment={() => handleOpenAppointment('')}
        onOpenPractice={handleOpenPracticeDirect}
      />

      {/* 4. OVERLAYS, MODALS, AND FLYOUT COMPLIANCES */}
      
      {/* Search Overlay dialog */}
      <SearchPopup
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenPractice={handleOpenPracticeDirect}
        onOpenArticle={handleOpenArticleDirect}
      />

      {/* Appointment scheduling widget */}
      <AppointmentModal
        isOpen={appointmentOpen}
        onClose={() => setAppointmentOpen(false)}
        initialPracticeId={selectedPracticeId}
      />

      {/* Regulatory Cookie Banner */}
      <CookieConsent />

      {/* Delayed First-time Newsletter Engagement */}
      <NewsletterPopup />

      {/* Ambient floating and mobile anchoring metrics */}
      <FloatingElements onOpenAppointment={() => handleOpenAppointment('')} />

    </div>
  );
}
