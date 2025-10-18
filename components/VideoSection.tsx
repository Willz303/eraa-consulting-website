
import React from 'react';

const VideoSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-dark">Discover Our Approach</h2>
          <p className="text-lg text-brand-accent mt-2">See how we're changing the game for SMEs.</p>
        </div>
        <div className="aspect-w-16 aspect-h-9 max-w-4xl mx-auto shadow-2xl rounded-lg overflow-hidden">
          <iframe
            src="https://www.youtube.com/embed/rnA-kQoXaB4"
            title="ERAA Consulting Promotional Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
