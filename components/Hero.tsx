import React from 'react';

interface HeroProps {
  openModal: () => void;
}

const Hero: React.FC<HeroProps> = ({ openModal }) => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-slate-50 to-teal-50 pt-20 pb-32">
      <div className="container mx-auto px-6 text-center">
        <div className="animate-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-extrabold text-brand-dark leading-tight mb-4">
            Digital-First Accounting for Modern SMEs
          </h2>
          <p className="text-lg md:text-xl text-brand-accent max-w-3xl mx-auto mb-8">
            Efficiency, clarity, and innovation for your finances. We transform traditional accounting with online, digital, and cloud technology.
          </p>
          <button 
            onClick={openModal} 
            className="bg-brand-primary text-white font-bold text-lg px-10 py-4 rounded-full hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Get Your Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;