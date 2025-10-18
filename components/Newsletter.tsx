
import React, { useState } from 'react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing with ${email}!`);
      setEmail('');
    } else {
      alert('Please enter a valid email address.');
    }
  };

  return (
    <section className="py-20 bg-brand-secondary">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Stay Ahead with Our Newsletter</h2>
        <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">Get the latest financial tips, tax news, and business insights delivered to your inbox.</p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-center max-w-lg mx-auto gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-grow px-6 py-3 rounded-full text-brand-dark focus:outline-none focus:ring-4 focus:ring-blue-300"
            required
          />
          <button type="submit" className="bg-brand-primary text-white font-semibold px-8 py-3 rounded-full hover:bg-opacity-90 transition-all shadow-md">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
