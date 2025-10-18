import React from 'react';
import { sectors } from '../constants';

interface SectorsPageProps {
  onSelectSector: (sector: typeof sectors[0]) => void;
}

const SectorsPage: React.FC<SectorsPageProps> = ({ onSelectSector }) => {
  return (
    <main className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">Sectors We Support</h1>
          <p className="text-lg md:text-xl text-brand-accent max-w-3xl mx-auto mt-4">
            Providing expert, tailored accounting services for a diverse range of industries.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((sector, index) => (
            <div
              key={index}
              onClick={() => onSelectSector(sector)}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 flex items-center cursor-pointer"
            >
              <span className="text-2xl mr-4">💼</span>
              <h2 className="text-lg font-semibold text-brand-primary">{sector.name}</h2>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default SectorsPage;
