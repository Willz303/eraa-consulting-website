
import React from 'react';

const Contact: React.FC = () => {
    const hours = [
        { day: 'Monday', time: '8 am – 8 pm' },
        { day: 'Tuesday', time: '8 am – 8 pm' },
        { day: 'Wednesday', time: '8 am – 8 pm' },
        { day: 'Thursday', time: '8 am – 8 pm' },
        { day: 'Friday', time: '8 am – 8 pm' },
        { day: 'Saturday', time: '10 am – 8 pm' },
        { day: 'Sunday', time: 'Closed' },
    ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-brand-dark">Let's Get in Touch</h2>
          <p className="text-xl text-brand-accent mt-4">We're here to help your business thrive. Schedule a free consultation today.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-slate-50 p-10 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-brand-primary mb-6">Contact Details</h3>
                <div className="space-y-6 text-lg">
                    <div className="flex items-start space-x-4">
                        <span className="text-brand-primary mt-1">📍</span>
                        <p className="text-brand-accent">7 Bell Yard, London WC2A 2JR</p>
                    </div>
                    <div className="flex items-start space-x-4">
                        <span className="text-brand-primary mt-1">📞</span>
                        <p className="text-brand-accent">07400 439071</p>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                    <h4 className="text-xl font-semibold text-brand-primary mb-4">Business Hours</h4>
                    <ul className="space-y-2 text-brand-accent">
                        {hours.map(item => (
                             <li key={item.day} className="flex justify-between">
                                <span>{item.day}</span>
                                <span className="font-medium">{item.time}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="h-96 bg-gray-200 rounded-xl shadow-lg flex items-center justify-center text-gray-500 overflow-hidden">
                <img src="https://picsum.photos/800/600?grayscale" alt="Map to ERAA Consulting" className="w-full h-full object-cover" />
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
