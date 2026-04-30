import React from 'react';
import { Microscope, BookMarked, MonitorPlay, Dumbbell, Palette, Globe } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Microscope size={32} />,
      title: 'Advanced Laboratories',
      description: 'State-of-the-art science labs equipped for hands-on experiments and modern research.',
    },
    {
      icon: <MonitorPlay size={32} />,
      title: 'Smart Classrooms',
      description: 'Interactive digital boards and high-speed connectivity in every classroom.',
    },
    {
      icon: <BookMarked size={32} />,
      title: 'Extensive Library',
      description: 'A vast collection of physical and digital resources to foster a love for reading.',
    },
    {
      icon: <Dumbbell size={32} />,
      title: 'Sports Complex',
      description: 'Olympic-sized pool, multiple courts, and expansive fields for athletic excellence.',
    },
    {
      icon: <Palette size={32} />,
      title: 'Arts Studio',
      description: 'Dedicated spaces for visual arts, music, and performing arts to nurture creativity.',
    },
    {
      icon: <Globe size={32} />,
      title: 'Global Curriculum',
      description: 'Internationally recognized syllabus designed to prepare students for top global universities.',
    },
  ];

  return (
    <section className="py-24 bg-gray-50 md:pt-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-2">World-Class Facilities</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Environments designed to inspire
          </h3>
          <p className="text-lg text-gray-600">
            We provide our students with the best possible infrastructure to support their academic journey and extracurricular passions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-xl bg-primary/5 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
