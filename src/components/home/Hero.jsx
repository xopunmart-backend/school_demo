import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Trophy } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url(/images/hero_background.png)',
          backgroundPosition: 'center 30%'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 to-primary/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center text-center">
        <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-sm font-semibold tracking-wider mb-6 backdrop-blur-sm border border-white/30 animate-fade-in-up">
          Admissions Open for 2026-2027
        </span>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-lg">
          Empowering Future <br className="hidden md:block" />
          <span className="text-accent">Leaders</span> Today
        </h1>
        
        <p className="max-w-2xl text-lg md:text-xl text-gray-200 mb-10 font-light leading-relaxed drop-shadow-md">
          A tradition of academic excellence, character development, and boundless opportunity. Join a community dedicated to your highest potential.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link 
            to="/admissions" 
            className="group flex items-center justify-center gap-2 bg-accent hover:bg-yellow-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            Apply Now
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            to="/about" 
            className="flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Virtual Tour
          </Link>
        </div>
      </div>

      {/* Stats Glassmorphism Bar - Positioned at bottom */}
      <div className="absolute bottom-0 left-0 w-full z-20 translate-y-1/2 hidden md:block">
        <div className="max-w-5xl mx-auto px-4">
          <div className="glassmorphism rounded-2xl py-6 px-8 grid grid-cols-3 gap-8 text-center divide-x divide-gray-200/20">
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-3 rounded-full mb-3 text-primary">
                <Users size={28} />
              </div>
              <h3 className="text-3xl font-bold text-gray-800">1,200+</h3>
              <p className="text-gray-500 font-medium">Active Students</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-3 rounded-full mb-3 text-primary">
                <BookOpen size={28} />
              </div>
              <h3 className="text-3xl font-bold text-gray-800">100%</h3>
              <p className="text-gray-500 font-medium">Graduation Rate</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary/10 p-3 rounded-full mb-3 text-primary">
                <Trophy size={28} />
              </div>
              <h3 className="text-3xl font-bold text-gray-800">50+</h3>
              <p className="text-gray-500 font-medium">State Championships</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
