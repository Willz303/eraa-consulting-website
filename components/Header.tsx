import React, { useState, useEffect } from 'react';

interface HeaderProps {
  scrollToSection: (sectionId: string) => void;
  openModal: () => void;
  navigateTo: (page: string) => void;
  currentPage: string;
}

const Header: React.FC<HeaderProps> = ({ scrollToSection, openModal, navigateTo, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const linkClasses = "transition-colors cursor-pointer font-medium";
  const activeLinkClasses = "text-brand-primary";
  const inactiveLinkClasses = "text-brand-accent hover:text-brand-primary";

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 shadow-md backdrop-blur-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-brand-primary cursor-pointer" onClick={() => scrollToSection('home')}>
          ERAA Consulting
        </h1>
        <nav className="hidden md:flex items-center space-x-8">
          <a onClick={() => navigateTo('home')} className={`${linkClasses} ${currentPage === 'home' ? activeLinkClasses : inactiveLinkClasses}`}>Home</a>
          <a onClick={() => scrollToSection('testimonials')} className={`${linkClasses} ${inactiveLinkClasses}`}>Testimonials</a>
          <a onClick={() => navigateTo('sectors')} className={`${linkClasses} ${currentPage === 'sectors' ? activeLinkClasses : inactiveLinkClasses}`}>Sectors</a>
          <button onClick={openModal} className="bg-brand-primary text-white font-semibold px-6 py-2 rounded-full hover:bg-opacity-90 transition-all shadow-sm hover:shadow-lg transform hover:-translate-y-0.5">
            Book a Call
          </button>
        </nav>
        <div className="md:hidden">
          <button onClick={openModal} className="bg-brand-primary text-white font-semibold px-4 py-2 rounded-full hover:bg-opacity-90 transition-all shadow-sm">
            Contact
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;