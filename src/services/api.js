/**
 * Placeholder API Service
 * Prepared for future Firebase or REST API integration
 */

export const api = {
  // Notices
  getNotices: async () => {
    // Placeholder implementation
    return Promise.resolve([]);
  },
  
  // Admissions
  submitAdmissionForm: async (data) => {
    // Placeholder implementation
    console.log('Form data ready for backend:', data);
    return Promise.resolve({ success: true });
  },

  // Contact
  submitContactForm: async (data) => {
    // Placeholder implementation
    console.log('Contact data ready for backend:', data);
    return Promise.resolve({ success: true });
  },

  // Gallery
  getGalleryImages: async () => {
    // Placeholder implementation
    return Promise.resolve([]);
  }
};

export default api;
