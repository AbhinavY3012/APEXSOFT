import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase.js';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) {
      newErrors.name = 'Name can only contain letters and spaces';
    }
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Subject validation
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    } else if (formData.subject.trim().length < 5) {
      newErrors.subject = 'Subject must be at least 5 characters long';
    } else if (formData.subject.trim().length > 100) {
      newErrors.subject = 'Subject must be less than 100 characters';
    }
    
    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    } else if (formData.message.trim().length > 1000) {
      newErrors.message = 'Message must be less than 1000 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitting(false);
      return;
    }
    
    try {
      // Save to Firebase Firestore
      const contactData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        status: 'new',
        submittedAt: serverTimestamp(),
        source: 'website'
      };

      const docRef = await addDoc(collection(db, 'contacts'), contactData);
      console.log('Contact form submitted with ID:', docRef.id);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setErrors({});
      
      // Show toast notification
      setShowToast(true);
      // Hide toast after 4 seconds
      setTimeout(() => setShowToast(false), 4000);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex h-auto min-h-screen w-full flex-col">
      {/* Hero Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Get in Touch
            </h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              We're here to help. Reach out to us with any questions or inquiries, and we'll get back to you as soon as possible.
            </p>
          </div>
          
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
            {/* Contact Form */}
            <div className="lg:col-span-3 card p-6 lg:p-8">
              <h2 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="name">
                    Your Name *
                  </label>
                  <div className="mt-1">
                    <input
                      className={`block w-full rounded-lg p-3 text-gray-900 dark:text-white shadow-sm focus:ring-2 transition-all duration-200 ${
                        errors.name 
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200 bg-red-50 dark:bg-red-900/20' 
                          : 'border-gray-300 bg-background-light dark:bg-gray-800 focus:border-primary focus:ring-primary-200 dark:border-gray-600'
                      } dark:placeholder-gray-400`}
                      id="name"
                      name="name"
                      placeholder="Enter your name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {errors.name}
                      </p>
                    )}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="email">
                    Your Email *
                  </label>
                  <div className="mt-1">
                    <input
                      className={`block w-full rounded-lg p-3 text-gray-900 dark:text-white shadow-sm focus:ring-2 transition-all duration-200 ${
                        errors.email 
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200 bg-red-50 dark:bg-red-900/20' 
                          : 'border-gray-300 bg-background-light dark:bg-gray-800 focus:border-primary focus:ring-primary-200 dark:border-gray-600'
                      } dark:placeholder-gray-400`}
                      id="email"
                      name="email"
                      placeholder="Enter your email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="subject">
                    Subject *
                  </label>
                  <div className="mt-1">
                    <input
                      className={`block w-full rounded-lg p-3 text-gray-900 dark:text-white shadow-sm focus:ring-2 transition-all duration-200 ${
                        errors.subject 
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200 bg-red-50 dark:bg-red-900/20' 
                          : 'border-gray-300 bg-background-light dark:bg-gray-800 focus:border-primary focus:ring-primary-200 dark:border-gray-600'
                      } dark:placeholder-gray-400`}
                      id="subject"
                      name="subject"
                      placeholder="Enter the subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="message">
                    Message *
                  </label>
                  <div className="mt-1">
                    <textarea
                      className={`block w-full rounded-lg p-3 text-gray-900 dark:text-white shadow-sm focus:ring-2 transition-all duration-200 resize-none ${
                        errors.message 
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200 bg-red-50 dark:bg-red-900/20' 
                          : 'border-gray-300 bg-background-light dark:bg-gray-800 focus:border-primary focus:ring-primary-200 dark:border-gray-600'
                      } dark:placeholder-gray-400`}
                      id="message"
                      name="message"
                      placeholder="Enter your message (minimum 10 characters)"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                    <div className="mt-1 flex justify-between items-center">
                      {errors.message ? (
                        <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">error</span>
                          {errors.message}
                        </p>
                      ) : (
                        <div></div>
                      )}
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formData.message.length}/1000
                      </p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <button
                    className={`btn-primary w-full transition-all duration-200 ${
                      isSubmitting ? 'opacity-75 cursor-not-allowed' : 'hover:shadow-lg'
                    }`}
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                        Sending...
                      </span>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Information */}
            <div className="card p-4 lg:p-6 h-fit">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-base">location_on</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-0.5">Address</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-xs leading-relaxed">
                      Vishrambag, Sangli - 416415
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-base">call</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-0.5">Phone</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-xs">7796457176, 9172501664</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-base">mail</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-0.5">Email</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-xs">apexsofttechnology@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-base">schedule</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-0.5">Hours</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-xs">
                      Mon-Fri: 9AM-6PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
          <div className="bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 min-w-[320px]">
            <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">check</span>
            </div>
            <div>
              <p className="font-semibold">Message Sent Successfully!</p>
              <p className="text-sm opacity-90">Thank you for contacting us. We'll get back to you soon.</p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="ml-auto w-6 h-6 bg-green-400 hover:bg-green-300 rounded-full flex items-center justify-center transition-colors duration-200"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Contact;
