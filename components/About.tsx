
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-brand-dark mb-4">A Modern, Digital-First Accounting Experience</h2>
          <div className="w-24 h-1 bg-brand-primary mx-auto mb-6"></div>
          <p className="text-lg text-brand-accent leading-relaxed">
            Our approach transforms traditional accounting, tax, compliance, and bookkeeping for SMEs. We embrace the shift towards online, digital, and cloud technology—bringing efficiency, clarity, and innovation to your finances.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
