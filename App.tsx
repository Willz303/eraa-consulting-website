import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import VideoSection from './components/VideoSection';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Modal from './components/Modal';
import Blogs from './components/Blogs';
import SectorsPage from './components/SectorsPage';
import SectorDetailPage from './components/SectorDetailPage';
import { sectors } from './constants';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedSector, setSelectedSector] = useState<typeof sectors[0] | null>(null);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    setSelectedSector(null); // Reset sector selection when changing main pages
    window.scrollTo(0, 0); // Scroll to top on page change
  };
  
  const handleSelectSector = (sector: typeof sectors[0]) => {
    setSelectedSector(sector);
    window.scrollTo(0, 0);
  };

  const handleBackToSectors = () => {
    setSelectedSector(null);
  };

  const scrollToSection = (sectionId: string) => {
    if (currentPage !== 'home') {
      navigateTo('home');
      // Use a timeout to ensure the DOM has updated before scrolling
      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };
  
  const renderContent = () => {
    if (currentPage === 'sectors') {
      if (selectedSector) {
        return <SectorDetailPage sector={selectedSector} onBack={handleBackToSectors} />;
      }
      return <SectorsPage onSelectSector={handleSelectSector} />;
    }

    return (
      <main>
        <div id="home">
          <Hero openModal={openModal} />
        </div>
        <About />
        <Services />
        <VideoSection />
        <div id="testimonials">
          <Testimonials />
        </div>
        <Blogs />
        <Newsletter />
        <div id="contact">
          <Contact />
        </div>
      </main>
    );
  };

  return (
    <div className="bg-brand-light text-brand-dark font-sans">
      <Header 
        scrollToSection={scrollToSection} 
        openModal={openModal} 
        navigateTo={navigateTo} 
        currentPage={currentPage}
      />
      {renderContent()}
      <Footer />
      <Modal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default App;