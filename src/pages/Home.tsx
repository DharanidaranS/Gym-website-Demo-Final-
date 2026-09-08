import React, { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoadingScreen from '../components/LoadingScreen';

// Home Sections
import Hero from '../sections/Home/Hero';
import Stats from '../sections/Home/Stats';
import About from '../sections/Home/About';
import ProgramsSection from '../sections/Home/ProgramsSection';
import Experience from '../sections/Home/Experience';
import WhyVybe from '../sections/Home/WhyVybe';
import Transformations from '../sections/Home/Transformations';
import TrainersSection from '../sections/Home/TrainersSection';
import PricingSection from '../sections/Home/PricingSection';
import BmiCalculator from '../sections/Home/BmiCalculator';
import Schedule from '../sections/Home/Schedule';
import Facilities from '../sections/Home/Facilities';
import GallerySection from '../sections/Home/GallerySection';
import TestimonialsSection from '../sections/Home/TestimonialsSection';
import Quote from '../sections/Home/Quote';
import Faq from '../sections/Home/Faq';
import ContactCTA from '../sections/Home/ContactCTA';

const Home = () => {

  return (
    <>
      <LoadingScreen />
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <ProgramsSection />
        <Experience />
        <WhyVybe />
        <Transformations />
        <TrainersSection />
        <PricingSection />
        <BmiCalculator />
        <Schedule />
        <Facilities />
        <GallerySection />
        <TestimonialsSection />
        <Quote />
        <Faq />
        <ContactCTA />
      </main>
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <a href="https://wa.me/1234567890" className="floating-whatsapp" aria-label="WhatsApp Us">
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      </a>
    </>
  );
};

export default Home;
