import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import BudgetModal from './components/BudgetModal';
import Hero from './components/Hero';
import ValueProp from './components/ValueProp';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import CTAUrgencia from './components/CTAUrgência';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);

  // IntersectionObserver to orchestrate smooth scroll reveal elements dynamically
  useEffect(() => {
    if (isLoading) return;

    const observerOption = {
      root: null,
      rootMargin: '0px',
      threshold: 0.12,
    };

    const handleReveal = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    };

    const observer = new IntersectionObserver(handleReveal, observerOption);

    // Target rows and grids to animate incrementally
    const targetIDs = [
      '#pilares',
      '#about-image-pane',
      '#about-text-pane',
      '#services-grid',
      '#steps-row',
      '#portfolio-grid',
      '#contact-info-panel',
      '#contact-form-panel'
    ];

    targetIDs.forEach((selector) => {
      const el = document.querySelector(selector);
      if (el) {
        el.classList.add('reveal-init');
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [isLoading]);

  return (
    <>
      {/* 1.5s Drawing loader initialization */}
      {isLoading ? (
        <LoadingScreen onFinish={() => setIsLoading(false)} />
      ) : (
        <div className="relative min-h-screen bg-white text-gray-dark selection:bg-gold-primary selection:text-white" id="main-layout-frame">
          
          {/* Main Fixed Navbar */}
          <Navbar onOpenBudgetModal={() => setIsBudgetOpen(true)} />

          {/* Majestic Hero Banner */}
          <Hero onOpenBudgetModal={() => setIsBudgetOpen(true)} />

          {/* Standard Value Proposition Columns */}
          <ValueProp />

          {/* Architectural Portrait & Stories */}
          <AboutUs />

          {/* Standard 6 columns Service List with descriptive cards */}
          <Services />

          {/* Workflow guide process */}
          <HowItWorks />

          {/* Dynamic Portfolio filtering masonry layout */}
          <Portfolio />

          {/* Autoplay Slider client testimonials */}
          <Testimonials />

          {/* Conversion urge center banner with pulsing CTA */}
          <CTAUrgencia />

          {/* Fully validated form contact with integrated phone coordinates */}
          <Contact />

          {/* Clean styled brand footer layout */}
          <Footer />

          {/* Floating Action Pulsing WhatsApp bubble */}
          <WhatsAppFloat />

          {/* Interactive quick pricing simulation appraisal popup */}
          <BudgetModal
            isOpen={isBudgetOpen}
            onClose={() => setIsBudgetOpen(false)}
          />

        </div>
      )}
    </>
  );
}
