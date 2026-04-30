import React, { useState } from 'react';
import { FileText, CheckCircle2, ChevronRight, FileDown, Square } from 'lucide-react';

const Admissions = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    parentPhone: '',
    targetClass: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ studentName: '', parentPhone: '', targetClass: '', message: '' });
    }, 5000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header Banner */}
      <div className="bg-blue-50 pt-20 pb-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="bg-gray-200 text-gray-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-6 inline-block">Join Our Community</span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Begin Your Journey to Excellence</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
            We are now accepting applications for the upcoming academic year. Discover a nurturing environment where potential meets opportunity.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Info */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Process */}
            <div className="bg-white rounded-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                Admission Process
              </h2>
              
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-blue-200">
                {[
                  { title: 'Inquiry', desc: 'Reach out to our admissions team to learn more about the curriculum and campus life.' },
                  { title: 'Form Submission', desc: 'Complete the online application form and submit all required documentation.' },
                  { title: 'Interview', desc: 'An interactive session with the prospective student and parents to understand goals and fit.' },
                  { title: 'Result', desc: 'Final admission decision communicated within two weeks of the interview.' }
                ].map((step, index) => (
                  <div key={index} className="relative flex items-start md:items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white ${index === 0 ? 'bg-yellow-400' : 'bg-blue-200'} text-gray-900 font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 mt-1 md:mt-0`}>
                      {index + 1}
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] py-2 px-2 md:p-5">
                      <div className="flex items-center justify-between mb-1">
                         <h4 className="font-bold text-gray-900 text-lg">{step.title}</h4>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Documents */}
            <div className="bg-white rounded-2xl p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Required Documents
                </h2>
                <FileText className="text-yellow-600" />
              </div>
              <div className="space-y-3">
                {[
                  'Birth Certificate Copy',
                  'Previous Academic Transcripts',
                  'Passport Size Photographs (4)',
                  'Proof of Address',
                  'Medical Fitness Certificate',
                  'Parent ID Proof'
                ].map((doc, idx) => (
                  <div key={idx} className="flex items-center p-4 border border-gray-100 rounded-xl bg-white shadow-sm">
                    <Square className="text-gray-300 mr-4 flex-shrink-0" size={20} />
                    <span className="text-gray-700 text-sm font-medium">{doc}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-5">
            <div className="bg-[#0f2851] rounded-2xl shadow-xl p-8 sticky top-28">
              <h3 className="text-xl font-bold text-white mb-2">Online Admission Form</h3>
              <p className="text-blue-200 text-sm mb-6">Fill out the details below to initiate the admission process.</p>
              
              {isSubmitted ? (
                <div className="bg-green-50/10 border border-green-500/30 rounded-xl p-6 text-center animate-fade-in">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-green-400">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">Application Received!</h4>
                  <p className="text-blue-100 text-sm">
                    Thank you for applying. Our admissions team will contact you shortly on the provided phone number.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-blue-100 mb-1">Student Name</label>
                    <input 
                      type="text" 
                      name="studentName"
                      required
                      value={formData.studentName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border-none focus:ring-2 focus:ring-yellow-400 transition-colors bg-white text-gray-900"
                      placeholder="Full Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-100 mb-1">Parent Phone</label>
                    <input 
                      type="tel" 
                      name="parentPhone"
                      required
                      value={formData.parentPhone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border-none focus:ring-2 focus:ring-yellow-400 transition-colors bg-white text-gray-900"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-100 mb-1">Target Class</label>
                    <select 
                      name="targetClass"
                      required
                      value={formData.targetClass}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border-none focus:ring-2 focus:ring-yellow-400 transition-colors bg-white text-gray-900"
                    >
                      <option value="" disabled>Select Grade</option>
                      <option value="nursery">Nursery / KG</option>
                      <option value="primary">Primary (I - V)</option>
                      <option value="middle">Middle School (VI - VIII)</option>
                      <option value="senior">Senior School (IX - XII)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-100 mb-1">Message (Optional)</label>
                    <textarea 
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border-none focus:ring-2 focus:ring-yellow-400 transition-colors bg-white text-gray-900 resize-none"
                      placeholder="Any specific questions?"
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-[#e8a821] hover:bg-yellow-500 text-white font-bold py-3.5 px-6 rounded-lg transition-all shadow-md flex items-center justify-center group mt-4"
                  >
                    Submit Application
                    <ChevronRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <p className="text-xs text-center text-blue-200 mt-4">
                    By submitting, you agree to our <a href="#" className="underline">Privacy Policy</a>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
