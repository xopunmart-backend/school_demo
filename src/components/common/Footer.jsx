import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & About */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <GraduationCap size={32} className="text-accent" />
              <span className="font-bold text-2xl text-white tracking-tight">
                Academy of Excellence
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Empowering future leaders through rigorous academics, character development, and a commitment to lifelong learning in a dynamic world.
            </p>
            <div className="flex space-x-4 pt-4 text-xs font-bold uppercase">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">FB</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">TW</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">IG</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">IN</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6 uppercase tracking-wider relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-accent -mb-2"></span>
            </h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Academics', 'Admissions', 'Gallery'].map((link) => (
                <li key={link}>
                  <Link 
                    to={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '-')}`}
                    className="text-sm hover:text-accent transition-colors flex items-center before:content-['›'] before:mr-2 before:text-accent"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6 uppercase tracking-wider relative inline-block">
              Information
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-accent -mb-2"></span>
            </h3>
            <ul className="space-y-3">
              {['Notices', 'Events', 'Careers', 'Privacy Policy', 'Terms of Service'].map((link) => (
                <li key={link}>
                  <Link 
                    to={`/${link.toLowerCase().replace(' ', '-')}`}
                    className="text-sm hover:text-accent transition-colors flex items-center before:content-['›'] before:mr-2 before:text-accent"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6 uppercase tracking-wider relative inline-block">
              Contact Us
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-accent -mb-2"></span>
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="text-accent mt-1 mr-3 flex-shrink-0" size={18} />
                <span>123 Education Boulevard<br />Knowledge City, ST 12345</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-accent mr-3 flex-shrink-0" size={18} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-accent mr-3 flex-shrink-0" size={18} />
                <a href="mailto:info@academyexcellence.edu" className="hover:text-white transition-colors">
                  info@academyexcellence.edu
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {currentYear} Academy of Excellence. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed for Educational Excellence</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
