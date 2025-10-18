import React from 'react';
import { sectors } from '../constants';

interface SectorDetailPageProps {
  sector: typeof sectors[0];
  onBack: () => void;
}

const SectorDetailPage: React.FC<SectorDetailPageProps> = ({ sector, onBack }) => {
  return (
    <main className="py-20 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={onBack}
            className="text-brand-primary font-medium hover:underline mb-8 flex items-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Back to All Sectors
          </button>
          
          <div className="bg-slate-50 p-10 rounded-xl shadow-lg animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-4">{sector.name}</h1>
            <div className="w-24 h-1 bg-brand-primary mb-6"></div>
            <p className="text-lg text-brand-accent leading-relaxed">
              {sector.description}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SectorDetailPage;
