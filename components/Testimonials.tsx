import React from 'react';
import { testimonials } from '../constants';
import { Testimonial } from '../types';
import StarIcon from './icons/StarIcon';

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col h-full">
    <div className="flex items-center mb-4">
      {[...Array(testimonial.stars)].map((_, i) => <StarIcon key={i} />)}
    </div>
    <p className="text-brand-accent italic mb-6 flex-grow">"{testimonial.quote}"</p>
    <div>
      <p className="font-bold text-brand-primary">{testimonial.author}</p>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-dark">What Our Clients Say</h2>
          <p className="text-lg text-brand-accent mt-2">Trusted by entrepreneurs and SMEs for years.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;