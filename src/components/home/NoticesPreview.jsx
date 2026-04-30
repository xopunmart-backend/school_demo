import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronRight, Bell } from 'lucide-react';

const NoticesPreview = () => {
  const notices = [
    {
      id: 1,
      title: 'Annual Science Fair 2026 Registration Open',
      date: 'May 15, 2026',
      category: 'Events',
      isNew: true
    },
    {
      id: 2,
      title: 'Final Examination Schedule for Grades 9-12',
      date: 'May 10, 2026',
      category: 'Academics',
      isNew: true
    },
    {
      id: 3,
      title: 'Parent-Teacher Meeting for Middle School',
      date: 'May 05, 2026',
      category: 'Meetings',
      isNew: false
    },
    {
      id: 4,
      title: 'Summer Sports Camp Enrollment details',
      date: 'May 01, 2026',
      category: 'Sports',
      isNew: false
    }
  ];

  return (
    <section className="py-24 bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <Bell className="text-accent" size={20} />
              <h2 className="text-accent font-bold tracking-wide uppercase text-sm">Notice Board</h2>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold">
              Latest Announcements
            </h3>
          </div>
          <Link 
            to="/notices" 
            className="mt-6 md:mt-0 flex items-center text-white hover:text-accent transition-colors font-semibold group"
          >
            View All Notices 
            <ChevronRight className="ml-1 group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {notices.map((notice) => (
            <Link 
              key={notice.id} 
              to="/notices"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 rounded-xl p-6 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-primary text-xs font-bold px-3 py-1 rounded-full text-white">
                    {notice.category}
                  </span>
                  {notice.isNew && (
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                    </span>
                  )}
                </div>
                <h4 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
                  {notice.title}
                </h4>
              </div>
              <div className="flex items-center text-gray-400 text-sm mt-4">
                <Calendar size={16} className="mr-2" />
                {notice.date}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NoticesPreview;
