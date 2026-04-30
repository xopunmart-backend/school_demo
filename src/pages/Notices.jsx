import React from 'react';
import { Calendar, Download, Pin, Search } from 'lucide-react';

const Notices = () => {
  const allNotices = [
    { id: 1, title: 'Annual Science Fair 2026 Registration Open', date: 'May 15, 2026', category: 'Events', isPinned: true, hasAttachment: true },
    { id: 2, title: 'Final Examination Schedule for Grades 9-12', date: 'May 10, 2026', category: 'Academics', isPinned: true, hasAttachment: true },
    { id: 3, title: 'Parent-Teacher Meeting for Middle School', date: 'May 05, 2026', category: 'Meetings', isPinned: false, hasAttachment: false },
    { id: 4, title: 'Summer Sports Camp Enrollment details', date: 'May 01, 2026', category: 'Sports', isPinned: false, hasAttachment: true },
    { id: 5, title: 'Notice Regarding Transport Fee Revision', date: 'April 28, 2026', category: 'Administrative', isPinned: false, hasAttachment: false },
    { id: 6, title: 'Results of Inter-School Debate Competition', date: 'April 20, 2026', category: 'Events', isPinned: false, hasAttachment: true },
    { id: 7, title: 'School Closed on Account of National Holiday', date: 'April 12, 2026', category: 'Administrative', isPinned: false, hasAttachment: false },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-primary-dark/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">Updates & Information</span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Notice Board</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Stay informed with the latest announcements, schedules, and important information from the administration.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Search and Filter */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search notices..." 
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-primary transition-shadow"
            />
          </div>
          <select className="px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-primary text-gray-700 min-w-[200px]">
            <option value="all">All Categories</option>
            <option value="academics">Academics</option>
            <option value="events">Events</option>
            <option value="administrative">Administrative</option>
          </select>
        </div>

        {/* Notice List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <ul className="divide-y divide-gray-100">
            {allNotices.map((notice) => (
              <li key={notice.id} className={`p-6 hover:bg-gray-50 transition-colors ${notice.isPinned ? 'bg-blue-50/30' : ''}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                        notice.category === 'Events' ? 'bg-orange-100 text-orange-700' :
                        notice.category === 'Academics' ? 'bg-blue-100 text-blue-700' :
                        notice.category === 'Administrative' ? 'bg-gray-200 text-gray-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {notice.category}
                      </span>
                      {notice.isPinned && (
                        <span className="flex items-center text-red-500 text-xs font-semibold">
                          <Pin size={12} className="mr-1" /> Pinned
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors cursor-pointer">
                      {notice.title}
                    </h3>
                    <div className="flex items-center text-gray-500 text-sm mt-2">
                      <Calendar size={16} className="mr-2 text-primary/60" />
                      Published on {notice.date}
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    {notice.hasAttachment ? (
                      <button className="flex items-center justify-center gap-2 bg-white border border-gray-200 hover:border-primary hover:text-primary text-gray-600 px-4 py-2 rounded-lg font-medium transition-all text-sm shadow-sm w-full sm:w-auto">
                        <Download size={16} /> PDF
                      </button>
                    ) : (
                      <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm w-full sm:w-auto">
                        Read More
                      </button>
                    )}
                  </div>

                </div>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Pagination Dummy */}
        <div className="flex justify-center mt-8">
          <nav className="flex gap-1">
            <button className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-50">«</button>
            <button className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-bold shadow-sm">1</button>
            <button className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50">2</button>
            <button className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50">3</button>
            <button className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50">»</button>
          </nav>
        </div>

      </div>
    </div>
  );
};

export default Notices;
