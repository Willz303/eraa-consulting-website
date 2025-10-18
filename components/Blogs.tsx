import React from 'react';
import { blogs } from '../constants';

const Blogs: React.FC = () => {
  return (
    <section id="blogs" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-dark">From Our Blog</h2>
          <p className="text-lg text-brand-accent mt-2">The latest industry news, interviews, technologies, and resources.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <a 
              key={index} 
              href={blog.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group block bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-brand-primary mb-2 group-hover:text-brand-secondary transition-colors">{blog.title}</h3>
                <p className="text-brand-accent mb-4">{blog.description}</p>
                <span className="font-semibold text-brand-primary group-hover:underline">Read More →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
