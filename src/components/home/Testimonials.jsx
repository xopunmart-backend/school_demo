import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Jenkins',
      role: 'Alumna, Class of 2020',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
      quote: 'The Academy provided me with not just an exceptional education, but the confidence to pursue my dreams. The supportive faculty truly cared about my success.',
    },
    {
      name: 'David Chen',
      role: 'Parent of 10th Grader',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
      quote: 'We moved to this district specifically for this school. The holistic approach to education and the amazing facilities have completely transformed my son\'s attitude towards learning.',
    },
    {
      name: 'Dr. Emily Carter',
      role: 'Head of Science Department',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
      quote: 'Teaching here is a joy. The resources available allow us to innovate in the classroom, and the students are bright, curious, and motivated.',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-2">Our Community</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Hear From Our Family
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-2xl p-8 relative mt-10 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-20 h-20 rounded-full border-4 border-white shadow-md object-cover"
                />
              </div>
              <div className="pt-10 text-center">
                <Quote className="text-primary/20 w-12 h-12 mx-auto mb-4" />
                <p className="text-gray-600 italic mb-6">"{testimonial.quote}"</p>
                <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                <p className="text-sm text-primary">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
