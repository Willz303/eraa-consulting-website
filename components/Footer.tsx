import React from 'react';
import { socialLinks } from '../constants';
import FacebookIcon from './icons/FacebookIcon';
import LinkedInIcon from './icons/LinkedInIcon';
import TwitterIcon from './icons/TwitterIcon';
import YouTubeIcon from './icons/YouTubeIcon';
import MailIcon from './icons/MailIcon';


const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-accent text-white">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center justify-between sm:flex-row">
            <div className="text-center sm:text-left mb-4 sm:mb-0">
                <p className="font-bold text-lg">ERAA Consulting</p>
                <p className="text-sm text-gray-400 mt-1">Modern Accounting for the Modern Business</p>
            </div>
            <div className="flex items-center space-x-5">
                <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors"><TwitterIcon /></a>
                <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors"><FacebookIcon /></a>
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors"><LinkedInIcon /></a>
                <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors"><YouTubeIcon /></a>
                <a href={socialLinks.email} className="text-gray-300 hover:text-white transition-colors"><MailIcon /></a>
            </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-700 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} ERAA Consulting. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
