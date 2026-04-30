import React from 'react';
import { BookOpen, GraduationCap, Code, Globe2, Shapes, HeartPulse, ShieldCheck, FileBadge } from 'lucide-react';

const Academics = () => {
  const subjects = [
    { icon: <HeartPulse size={24} />, title: 'Sciences', desc: 'Physics, Chemistry, and Biology taught in state-of-the-art laboratories.' },
    { icon: <Shapes size={24} />, title: 'Mathematics', desc: 'Building strong analytical and problem-solving skills from foundation to advanced levels.' },
    { icon: <BookOpen size={24} />, title: 'Languages', desc: 'English, Regional Languages, and Foreign Language options focusing on literature and communication.' },
    { icon: <Globe2 size={24} />, title: 'Social Sciences', desc: 'History, Geography, and Civics to understand our world and society.' },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <span>Home</span>
            <span className="mx-2">&gt;</span>
            <span>Academics</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Academic Excellence</h1>
          <p className="text-lg text-gray-600 max-w-3xl leading-relaxed">
            Our curriculum is designed to foster intellectual curiosity, critical thinking, and a lifelong love of learning. We follow a globally recognized educational board framework, ensuring our students are prepared for the challenges of tomorrow.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="space-y-12">
          
          {/* Curriculum Standards */}
          <div className="bg-blue-50/50 rounded-2xl p-6 md:p-8 border border-blue-100 flex gap-4 items-start">
            <div className="mt-1">
              <FileBadge className="text-[#a18c64]" size={28} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Curriculum Standards</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                We are affiliated with the Central Board of Secondary Education (CBSE), offering a structured yet flexible syllabus that integrates core academic subjects with comprehensive co-curricular activities.
              </p>
            </div>
          </div>

          {/* Empowering Future Leaders Image */}
          <div className="relative rounded-3xl overflow-hidden h-[350px] shadow-lg">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop" 
              alt="Students studying" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8">
              <h2 className="text-white text-3xl font-bold">Empowering Future<br/>Leaders</h2>
            </div>
          </div>

          {/* Classes Offered */}
          <div className="text-center pt-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Classes Offered</h2>
            <p className="text-gray-600 mb-8 text-sm">Comprehensive education spanning from early childhood to young adulthood.</p>
            <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
              <span className="px-5 py-2.5 bg-gray-200/80 rounded-full text-sm font-medium text-gray-800">Nursery</span>
              <span className="px-5 py-2.5 bg-gray-200/80 rounded-full text-sm font-medium text-gray-800">Kindergarten</span>
              <span className="px-5 py-2.5 bg-gray-200/80 rounded-full text-sm font-medium text-gray-800">Primary (I - V)</span>
              <span className="px-5 py-2.5 bg-gray-200/80 rounded-full text-sm font-medium text-gray-800">Middle School (VI - VIII)</span>
              <span className="px-5 py-2.5 bg-gray-200/80 rounded-full text-sm font-medium text-gray-800">Senior Sec (IX - X)</span>
              <span className="px-5 py-2.5 bg-gray-200/80 rounded-full text-sm font-medium text-gray-800">Higher Secondary (XI - XII)</span>
            </div>
          </div>

          {/* Core Subjects Overview */}
          <div className="pt-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Core Subjects<br/>Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {subjects.map((subject, index) => (
                <div key={index} className="flex flex-col items-center text-center p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-[#556987] mb-6">
                    {subject.icon}
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 mb-3">{subject.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{subject.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Modern Pedagogical Approaches */}
          <div className="bg-blue-50/70 rounded-3xl p-6 md:p-10 border border-blue-100/50">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Modern<br/>Pedagogical<br/>Approaches</h2>
            <p className="text-gray-600 mb-8 text-sm leading-relaxed">
              We move beyond rote memorization. Our teaching methodology is student-centric, focusing on experiential learning and the practical application of knowledge.
            </p>
            <ul className="space-y-5 mb-10">
              {[
                { title: 'Project-Based Learning', desc: 'Encouraging collaborative problem-solving.' },
                { title: 'Technology Integration', desc: 'Smart classrooms and digital resources.' },
                { title: 'Continuous Assessment', desc: 'Regular feedback over high-stakes testing.' },
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <div className="mt-1 mr-4 text-[#a18c64] shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <span className="text-gray-900 font-bold text-sm block mb-0.5">{item.title}:</span>
                    <span className="text-gray-600 text-sm">{item.desc}</span>
                  </div>
                </li>
              ))}
            </ul>

            {/* Grid of Images */}
            <div className="grid grid-cols-2 gap-3 md:gap-4 h-[400px]">
              <div className="grid grid-rows-2 gap-3 md:gap-4 h-full">
                <div className="rounded-2xl overflow-hidden shadow-sm">
                  <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=600&auto=format&fit=crop" alt="Teacher with students" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-sm">
                  <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=600&auto=format&fit=crop" alt="Students using laptops" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="grid grid-rows-2 gap-3 md:gap-4 h-full">
                <div className="rounded-2xl overflow-hidden shadow-sm">
                  <img src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=600&auto=format&fit=crop" alt="Student writing" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-sm bg-[#0b1b3d] flex items-center justify-center p-6 text-center">
                  <h3 className="text-white font-bold text-xl italic leading-tight">
                    "Education is not the learning of facts, but the training of the mind to think."
                  </h3>
                </div>
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </div>
  );
};

export default Academics;
