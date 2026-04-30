import React from 'react';
import { Target, Flag, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-primary-dark text-white py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Our Legacy</h1>
        <p className="text-lg text-primary-light max-w-2xl mx-auto px-4 font-light">
          A tradition of academic excellence, character development, and empowering the leaders of tomorrow since 1954.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center text-primary mb-6">
              <Flag size={32} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              To cultivate an inspiring and rigorous educational environment that challenges students to reach their highest intellectual potential, fosters moral integrity, and develops a lifelong passion for learning and service to the global community.
            </p>
          </div>
          <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center text-accent mb-6">
              <Target size={32} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              To be recognized globally as a premier institution of secondary education, setting the standard for innovative pedagogy, holistic student development, and the preparation of enlightened, ethical leaders equipped for the complexities of the 21st century.
            </p>
          </div>
        </div>
      </div>

      {/* Principal Message */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="/images/principal.png" 
                alt="Principal" 
                className="rounded-2xl shadow-2xl w-full object-cover max-h-[600px]"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl hidden md:block">
                <div className="font-bold text-2xl text-gray-900">Dr. Jonathan Sterling</div>
                <div className="text-primary font-medium">Principal & Head of School</div>
              </div>
            </div>
            <div>
              <span className="bg-primary/10 text-primary font-semibold px-4 py-1.5 rounded-full text-sm inline-block mb-6">
                Message from the Principal
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                A Commitment to Excellence
              </h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Welcome to the Academy of Excellence. For nearly seven decades, our institution has stood as a beacon of learning, grounded in the belief that education is the most powerful tool for shaping the future.
                </p>
                <p className="italic border-l-4 border-accent pl-6 text-xl text-gray-700 font-serif">
                  "At the Academy of Excellence, we do not merely teach; we ignite potential. Our dedicated faculty ensures that every student is seen, challenged, and supported as they embark on their unique journey toward academic mastery and personal growth."
                </p>
                <p>
                  As you explore our website, I hope you catch a glimpse of the vibrant, dynamic, and inclusive community that defines us. We invite you to join us in our pursuit of knowledge and character.
                </p>
              </div>
              <div className="mt-8 md:hidden">
                <div className="font-bold text-xl text-gray-900">Dr. Jonathan Sterling</div>
                <div className="text-gray-500">Ph.D. Educational Leadership</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* History Timeline preview */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
         <h2 className="text-3xl font-bold text-gray-900 mb-6">A Legacy of Learning</h2>
         <p className="text-gray-600 max-w-3xl mx-auto mb-10 text-lg">
           From our humble beginnings in 1954 to our current state-of-the-art campus, explore the milestones that have shaped our institution into what it is today.
         </p>
         <button className="text-primary font-bold hover:text-primary-light flex items-center justify-center mx-auto transition-colors group">
            Learn More About Our History
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
         </button>
      </div>

    </div>
  );
};

export default About;
