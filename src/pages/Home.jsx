import React from 'react';
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import Testimonials from '../components/home/Testimonials';
import NoticesPreview from '../components/home/NoticesPreview';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Features />
      <NoticesPreview />
      <Testimonials />
    </div>
  );
};

export default Home;
