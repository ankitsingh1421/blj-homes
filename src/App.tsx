import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import Gallery from './components/Gallery';
import Videos from './components/Videos';
import Testimonials from './components/Testimonials';
import LocationMap from './components/LocationMap';
import EnquiryForm from './components/EnquiryForm';
import PopupForm from './components/PopupForm';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';

function App() {
  const [popupOpen, setPopupOpen] = useState(false);
  const [autoPopupEnabled, setAutoPopupEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !sessionStorage.getItem('popupSubmitted');
  });

  const openPopup = useCallback((source: 'manual' | 'auto' = 'manual') => {
    if (source === 'auto' && !autoPopupEnabled) return;
    setPopupOpen(true);
    if (source === 'manual') {
      setAutoPopupEnabled(false);
    }
  }, [autoPopupEnabled]);

  const closePopup = useCallback(() => {
    setPopupOpen(false);
    setAutoPopupEnabled(false);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('popupSubmitted')) {
      setAutoPopupEnabled(false);
      return;
    }

    const handleSubmission = () => setAutoPopupEnabled(false);
    const initialTimer = window.setTimeout(() => openPopup('auto'), 1500);
    const interval = window.setInterval(() => openPopup('auto'), 20000);

    window.addEventListener('popup-submitted', handleSubmission);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
      window.removeEventListener('popup-submitted', handleSubmission);
    };
  }, [openPopup]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero onEnquire={openPopup} />
      <Rooms onEnquire={openPopup} />
      <Services onEnquire={openPopup} />
      <AboutUs />
      <Gallery />
      <Videos />
      <Testimonials />
      <LocationMap />
      <EnquiryForm />
      <Footer />
      <WhatsAppButton />
      <PopupForm open={popupOpen} onClose={closePopup} />
    </div>
  );
}

export default App;
