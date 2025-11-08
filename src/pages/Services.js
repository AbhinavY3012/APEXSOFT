import React, { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useFormSubmission } from '../hooks/usePublicData';

const Services = () => {
  const { elementRef: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const { elementRef: mobileRef, isVisible: mobileVisible } = useScrollAnimation();
  const { elementRef: webRef, isVisible: webVisible } = useScrollAnimation();
  
  // Firebase form submission
  const { loading: submissionLoading, error: submissionError, success: submissionSuccess, submitAppDevelopmentRequest, submitIOSDevelopmentRequest, submitWebDevelopmentRequest, resetForm } = useFormSubmission();
  
  // Android App Form State
  const [isAndroidFormOpen, setIsAndroidFormOpen] = useState(false);
  const [androidFormData, setAndroidFormData] = useState({
    // Client Information
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    website: '',
    
    // Project Overview
    appName: '',
    appDescription: '',
    problemSolved: '',
    goals: '',
    
    
    // Design Preferences
    existingBranding: '',
    referenceApps: '',
    colorScheme: '',
    accessibilityRequirements: '',
    
    // Technical Requirements
    androidVersions: '',
    deviceSupport: '',
    backendRequirements: '',
    systemIntegration: '',
    
    // Monetization
    monetizationStrategy: '',
    inAppPurchases: '',
    adsIntegration: '',
    subscriptionPlans: '',
    
    // Timeline and Budget
    launchDate: '',
    fixedBudget: '',
    budgetRange: '',
    
    // Maintenance & Support
    postLaunchSupport: '',
    playStoreHelp: ''
  });
  const [androidFormErrors, setAndroidFormErrors] = useState({});
  const [isSubmittingAndroid, setIsSubmittingAndroid] = useState(false);
  const [showAndroidToast, setShowAndroidToast] = useState(false);

  // iOS App Form State
  const [isIOSFormOpen, setIsIOSFormOpen] = useState(false);
  const [iosFormData, setIOSFormData] = useState({
    // Client Information
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    website: '',
    
    // Project Overview
    appName: '',
    appDescription: '',
    problemSolved: '',
    goals: '',
    
    // iOS Specific Requirements
    targetIOSVersions: '',
    deviceSupport: '',
    appStoreRequirements: '',
    appleEcosystemIntegration: ''
  });
  const [iosFormErrors, setIOSFormErrors] = useState({});
  const [isSubmittingIOS, setIsSubmittingIOS] = useState(false);
  const [showIOSToast, setShowIOSToast] = useState(false);

  // Web Development Form State
  const [isWebFormOpen, setIsWebFormOpen] = useState(false);
  const [webFormData, setWebFormData] = useState({
    // Client Information
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    website: '',
    
    // Project Overview
    projectName: '',
    projectDescription: '',
    problemSolved: '',
    goals: '',
    
    // Web Specific Requirements
    websiteType: '',
    targetDevices: '',
    contentManagement: '',
    ecommerceNeeds: '',
    hostingPreference: '',
    domainRequirements: ''
  });
  const [webFormErrors, setWebFormErrors] = useState({});
  const [isSubmittingWeb, setIsSubmittingWeb] = useState(false);
  const [showWebToast, setShowWebToast] = useState(false);

  // Android Form Handlers
  const handleAndroidFormChange = (e) => {
    const { name, value } = e.target;
    setAndroidFormData({
      ...androidFormData,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (androidFormErrors[name]) {
      setAndroidFormErrors({
        ...androidFormErrors,
        [name]: ''
      });
    }
  };

  const validateAndroidForm = () => {
    const errors = {};
    
    // Required fields validation
    if (!androidFormData.companyName.trim()) errors.companyName = 'Company/Client name is required';
    if (!androidFormData.contactPerson.trim()) errors.contactPerson = 'Contact person is required';
    if (!androidFormData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(androidFormData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!androidFormData.phone.trim()) errors.phone = 'Phone number is required';
    if (!androidFormData.appDescription.trim()) errors.appDescription = 'App description is required';
    if (!androidFormData.problemSolved.trim()) errors.problemSolved = 'Problem description is required';
    
    return errors;
  };

  const handleAndroidFormSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateAndroidForm();
    if (Object.keys(validationErrors).length > 0) {
      setAndroidFormErrors(validationErrors);
      return;
    }
    
    try {
      // Submit to Firebase
      const requestData = {
        clientName: androidFormData.contactPerson,
        email: androidFormData.email,
        phone: androidFormData.phone,
        company: androidFormData.companyName,
        website: androidFormData.website,
        appName: androidFormData.appName,
        appDescription: androidFormData.appDescription,
        problemSolved: androidFormData.problemSolved,
        goals: androidFormData.goals,
        features: `${androidFormData.existingBranding}\n${androidFormData.referenceApps}\n${androidFormData.colorScheme}`,
        technicalRequirements: `Android Versions: ${androidFormData.androidVersions}\nDevice Support: ${androidFormData.deviceSupport}\nBackend: ${androidFormData.backendRequirements}\nIntegration: ${androidFormData.systemIntegration}`,
        monetization: `Strategy: ${androidFormData.monetizationStrategy}\nIn-App Purchases: ${androidFormData.inAppPurchases}\nAds: ${androidFormData.adsIntegration}\nSubscriptions: ${androidFormData.subscriptionPlans}`,
        timeline: androidFormData.launchDate,
        budget: androidFormData.budgetRange || androidFormData.fixedBudget,
        additionalNotes: `Post-launch Support: ${androidFormData.postLaunchSupport}\nPlay Store Help: ${androidFormData.playStoreHelp}`,
        requestType: 'Android App Development'
      };

      const result = await submitAppDevelopmentRequest(requestData);
      
      if (result.success) {
        console.log('Android App Request submitted with ID:', result.id);
        
        // Reset form and close modal
        setAndroidFormData({
          companyName: '', contactPerson: '', email: '', phone: '', website: '',
          appName: '', appDescription: '', problemSolved: '', goals: '',
          existingBranding: '', referenceApps: '', colorScheme: '', accessibilityRequirements: '',
          androidVersions: '', deviceSupport: '', backendRequirements: '', systemIntegration: '',
          monetizationStrategy: '', inAppPurchases: '', adsIntegration: '', subscriptionPlans: '',
          launchDate: '', fixedBudget: '', budgetRange: '',
          postLaunchSupport: '', playStoreHelp: ''
        });
        setAndroidFormErrors({});
        setIsAndroidFormOpen(false);
        
        // Show success message
        alert('Your Android app development request has been submitted successfully! We will contact you soon.');
      } else {
        alert('Error submitting request. Please try again.');
      }
      
      // Show success toast
      setShowAndroidToast(true);
      setTimeout(() => setShowAndroidToast(false), 4000);
      
    } catch (error) {
      console.error('Error submitting Android form:', error);
      alert('There was an error submitting your request. Please try again.');
    }
  };

  const closeAndroidForm = () => {
    setIsAndroidFormOpen(false);
    setAndroidFormData({
      companyName: '', contactPerson: '', email: '', phone: '', website: '',
      appName: '', appDescription: '', problemSolved: '', goals: '',
      existingBranding: '', referenceApps: '', colorScheme: '', accessibilityRequirements: '',
      androidVersions: '', deviceSupport: '', backendRequirements: '', systemIntegration: '',
      monetizationStrategy: '', inAppPurchases: '', adsIntegration: '', subscriptionPlans: '',
      launchDate: '', fixedBudget: '', budgetRange: '',
      postLaunchSupport: '', playStoreHelp: ''
    });
    setAndroidFormErrors({});
  };

  // iOS Form Handlers
  const handleIOSFormChange = (e) => {
    const { name, value } = e.target;
    setIOSFormData({
      ...iosFormData,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (iosFormErrors[name]) {
      setIOSFormErrors({
        ...iosFormErrors,
        [name]: ''
      });
    }
  };

  const validateIOSForm = () => {
    const errors = {};
    
    // Required fields validation
    if (!iosFormData.companyName.trim()) errors.companyName = 'Company/Client name is required';
    if (!iosFormData.contactPerson.trim()) errors.contactPerson = 'Contact person is required';
    if (!iosFormData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(iosFormData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!iosFormData.phone.trim()) errors.phone = 'Phone number is required';
    if (!iosFormData.appDescription.trim()) errors.appDescription = 'App description is required';
    if (!iosFormData.problemSolved.trim()) errors.problemSolved = 'Problem description is required';
    
    return errors;
  };

  const handleIOSFormSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateIOSForm();
    if (Object.keys(validationErrors).length > 0) {
      setIOSFormErrors(validationErrors);
      return;
    }
    
    try {
      // Submit to Firebase
      const requestData = {
        clientName: iosFormData.contactPerson,
        email: iosFormData.email,
        phone: iosFormData.phone,
        company: iosFormData.companyName,
        website: iosFormData.website,
        appName: iosFormData.appName,
        appDescription: iosFormData.appDescription,
        problemSolved: iosFormData.problemSolved,
        goals: iosFormData.goals,
        features: `iOS Versions: ${iosFormData.targetIOSVersions}\nDevice Support: ${iosFormData.deviceSupport}`,
        technicalRequirements: `App Store Requirements: ${iosFormData.appStoreRequirements}\nApple Ecosystem: ${iosFormData.appleEcosystemIntegration}`,
        additionalNotes: `iOS specific requirements and integrations`,
        requestType: 'iOS App Development'
      };

      const result = await submitIOSDevelopmentRequest(requestData);
      
      if (result.success) {
        console.log('iOS App Request submitted with ID:', result.id);
        
        // Reset form and close modal
        setIOSFormData({
          companyName: '', contactPerson: '', email: '', phone: '', website: '',
          appName: '', appDescription: '', problemSolved: '', goals: '',
          targetIOSVersions: '', deviceSupport: '', appStoreRequirements: '', appleEcosystemIntegration: ''
        });
        setIOSFormErrors({});
        setIsIOSFormOpen(false);
        
        // Show success message
        alert('Your iOS app development request has been submitted successfully! We will contact you soon.');
      } else {
        alert('Error submitting request. Please try again.');
      }
      
      // Show success toast
      setShowIOSToast(true);
      setTimeout(() => setShowIOSToast(false), 4000);
      
    } catch (error) {
      console.error('Error submitting iOS form:', error);
      alert('There was an error submitting your request. Please try again.');
    } finally {
      setIsSubmittingIOS(false);
    }
  };

  const closeIOSForm = () => {
    setIsIOSFormOpen(false);
    setIOSFormData({
      companyName: '', contactPerson: '', email: '', phone: '', website: '',
      appName: '', appDescription: '', problemSolved: '', goals: '',
      targetIOSVersions: '', deviceSupport: '', appStoreRequirements: '', appleEcosystemIntegration: ''
    });
    setIOSFormErrors({});
  };

  // Web Form Handlers
  const handleWebFormChange = (e) => {
    const { name, value } = e.target;
    setWebFormData({
      ...webFormData,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (webFormErrors[name]) {
      setWebFormErrors({
        ...webFormErrors,
        [name]: ''
      });
    }
  };

  const validateWebForm = () => {
    const errors = {};
    
    // Required fields validation
    if (!webFormData.companyName.trim()) errors.companyName = 'Company/Client name is required';
    if (!webFormData.contactPerson.trim()) errors.contactPerson = 'Contact person is required';
    if (!webFormData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(webFormData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!webFormData.phone.trim()) errors.phone = 'Phone number is required';
    if (!webFormData.projectDescription.trim()) errors.projectDescription = 'Project description is required';
    if (!webFormData.problemSolved.trim()) errors.problemSolved = 'Problem description is required';
    
    return errors;
  };

  const handleWebFormSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateWebForm();
    if (Object.keys(validationErrors).length > 0) {
      setWebFormErrors(validationErrors);
      return;
    }
    
    try {
      // Submit to Firebase
      const requestData = {
        clientName: webFormData.contactPerson,
        email: webFormData.email,
        phone: webFormData.phone,
        company: webFormData.companyName,
        website: webFormData.website,
        appName: webFormData.projectName,
        appDescription: webFormData.projectDescription,
        problemSolved: webFormData.problemSolved,
        goals: webFormData.goals,
        features: `Website Type: ${webFormData.websiteType}\nTarget Devices: ${webFormData.targetDevices}\nCMS: ${webFormData.contentManagement}`,
        technicalRequirements: `E-commerce: ${webFormData.ecommerceNeeds}\nHosting: ${webFormData.hostingPreference}\nDomain: ${webFormData.domainRequirements}`,
        additionalNotes: `Web development specific requirements and preferences`,
        requestType: 'Web Development'
      };

      const result = await submitWebDevelopmentRequest(requestData);
      
      if (result.success) {
        console.log('Web Development Request submitted with ID:', result.id);
        
        // Reset form and close modal
        setWebFormData({
          companyName: '', contactPerson: '', email: '', phone: '', website: '',
          projectName: '', projectDescription: '', problemSolved: '', goals: '',
          websiteType: '', targetDevices: '', contentManagement: '', ecommerceNeeds: '', 
          hostingPreference: '', domainRequirements: ''
        });
        setWebFormErrors({});
        setIsWebFormOpen(false);
        
        // Show success message
        alert('Your web development request has been submitted successfully! We will contact you soon.');
      } else {
        alert('Error submitting request. Please try again.');
      }
      
      // Show success toast
      setShowWebToast(true);
      setTimeout(() => setShowWebToast(false), 4000);
      
    } catch (error) {
      console.error('Error submitting Web form:', error);
      alert('There was an error submitting your request. Please try again.');
    }
  };

  const closeWebForm = () => {
    setIsWebFormOpen(false);
    setWebFormData({
      companyName: '', contactPerson: '', email: '', phone: '', website: '',
      projectName: '', projectDescription: '', problemSolved: '', goals: '',
      websiteType: '', targetDevices: '', contentManagement: '', ecommerceNeeds: '', 
      hostingPreference: '', domainRequirements: ''
    });
    setWebFormErrors({});
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      {/* Hero Section */}
      <section ref={heroRef} className="section-padding bg-gradient-primary">
        <div className="container-custom">
          <div 
            className={`text-center text-white transition-all duration-1000 ease-out ${
              heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-lg font-semibold uppercase tracking-wider text-primary-200 mb-4">Our Services</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-shadow-lg">
              Powering Your{' '}
              <span className="text-gradient bg-gradient-to-r from-white to-primary-200 bg-clip-text text-transparent">
                Digital Transformation
              </span>
            </h1>
            <p className="mx-auto mt-8 max-w-4xl text-xl lg:text-2xl text-primary-100 leading-relaxed">
              We offer a comprehensive suite of IT services to help your business thrive in the digital age. From mobile app development to web solutions, we've got you covered.
            </p>
          </div>
        </div>
      </section>

      {/* Mobile App Development Section */}
      <section ref={mobileRef} className="section-padding bg-surface-light dark:bg-surface-dark">
        <div className="container-custom">
          <div 
            className={`lg:text-center transition-all duration-1000 ease-out ${
              mobileVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-secondary-900 dark:text-white">
              Mobile App{' '}
              <span className="text-gradient">Development</span>
            </h2>
            <p className="mt-6 max-w-4xl mx-auto text-xl text-secondary-600 dark:text-secondary-400 leading-relaxed">
              Transform your ideas into reality with our expert mobile app development services. We specialize in creating high-performance, user-friendly apps for both Android and iOS platforms.
            </p>
          </div>
          
          <div className="mt-16 grid gap-12 md:grid-cols-2">
            {/* Android Development */}
            <div 
              className={`card-hover group transition-all duration-700 ease-out ${
                mobileVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.1s' }}
            >
              <div className="relative overflow-hidden">
                <img 
                  alt="Android App Development" 
                  className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src="/androidd.jpeg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="material-symbols-outlined text-5xl">android</span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-secondary-900 dark:text-white mb-6">
                  Android App Development
                </h3>
                <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed mb-6">
                  Reach a vast audience with a custom-built Android app. We focus on creating intuitive, feature-rich applications that meet your specific business needs and user expectations.
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">Kotlin</span>
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">Java</span>
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">React Native</span>
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">Flutter</span>
                </div>
                <button 
                  className="btn-primary w-full"
                  onClick={() => setIsAndroidFormOpen(true)}
                >
                  Get Android App
                </button>
              </div>
            </div>

            {/* iOS Development */}
            <div 
              className={`card-hover group transition-all duration-700 ease-out ${
                mobileVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              <div className="relative overflow-hidden">
                <img 
                  alt="iOS App Development" 
                  className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src="/ios.png"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="material-symbols-outlined text-5xl">phone_iphone</span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-secondary-900 dark:text-white mb-6">
                  iOS App Development
                </h3>
                <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed mb-6">
                  Tap into the lucrative iOS market with a sleek and powerful app designed for iPhones and iPads. Our expertise ensures seamless performance and a delightful user experience.
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">Swift</span>
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">SwiftUI</span>
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">UIKit</span>
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">React Native</span>
                </div>
                <button 
                  className="btn-primary w-full"
                  onClick={() => setIsIOSFormOpen(true)}
                >
                  Get iOS App
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Web Development Section */}
      <section ref={webRef} className="section-padding bg-gradient-secondary">
        <div className="container-custom">
          <div 
            className={`lg:text-center transition-all duration-1000 ease-out ${
              webVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-secondary-900 dark:text-white">
              Web{' '}
              <span className="text-gradient">Development</span>
            </h2>
            <p className="mt-6 max-w-4xl mx-auto text-xl text-secondary-600 dark:text-secondary-400 leading-relaxed">
              Establish a strong online presence with our comprehensive web development services. We create responsive, engaging websites that are optimized for performance and user experience.
            </p>
          </div>
          
          <div className="mt-16 flex justify-center">
            {/* Unified Web Development Card */}
            <div 
              className={`card-hover group transition-all duration-700 ease-out max-w-2xl w-full ${
                webVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="relative overflow-hidden">
                <img 
                  alt="Web Development" 
                  className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src="/web.jpg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="material-symbols-outlined text-5xl">web</span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-secondary-900 dark:text-white mb-6 text-center">
                  Web Development
                </h3>
                <p className="text-xl text-secondary-600 dark:text-secondary-400 leading-relaxed mb-8 text-center">
                  From responsive websites to complex web applications and e-commerce platforms - we create powerful web solutions that drive your business forward.
                </p>
                <div className="flex flex-wrap gap-3 mb-8 justify-center">
                  <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">HTML5</span>
                  <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">CSS3</span>
                  <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">JavaScript</span>
                  <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">React</span>
                  <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">Node.js</span>
                  <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">Python</span>
                  <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">PHP</span>
                  <span className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">WooCommerce</span>
                </div>
                <button 
                  className="btn-primary w-full text-lg py-4"
                  onClick={() => setIsWebFormOpen(true)}
                >
                  Get Web App
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Android App Development Form Modal */}
      {isAndroidFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white dark:bg-secondary-800 border-b border-secondary-200 dark:border-secondary-700 px-8 py-6 rounded-t-2xl z-20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-2xl">android</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
                      Android App Development Request
                    </h2>
                    <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                      Tell us about your Android app project requirements
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeAndroidForm}
                  className="w-10 h-10 bg-secondary-100 dark:bg-secondary-700 hover:bg-secondary-200 dark:hover:bg-secondary-600 rounded-lg flex items-center justify-center transition-colors duration-200"
                >
                  <span className="material-symbols-outlined text-secondary-600 dark:text-secondary-400">close</span>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleAndroidFormSubmit} className="p-8 space-y-8">
              
              {/* Client Information Section */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white border-b border-secondary-200 dark:border-secondary-700 pb-2">
                  Client Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Company/Client Name *
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={androidFormData.companyName}
                      onChange={handleAndroidFormChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 ${
                        androidFormErrors.companyName ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                      }`}
                      placeholder="Enter company or client name"
                    />
                    {androidFormErrors.companyName && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {androidFormErrors.companyName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      name="contactPerson"
                      value={androidFormData.contactPerson}
                      onChange={handleAndroidFormChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 ${
                        androidFormErrors.contactPerson ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                      }`}
                      placeholder="Enter contact person name"
                    />
                    {androidFormErrors.contactPerson && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {androidFormErrors.contactPerson}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={androidFormData.email}
                      onChange={handleAndroidFormChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 ${
                        androidFormErrors.email ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                      }`}
                      placeholder="Enter email address"
                    />
                    {androidFormErrors.email && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {androidFormErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={androidFormData.phone}
                      onChange={handleAndroidFormChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 ${
                        androidFormErrors.phone ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                      }`}
                      placeholder="Enter phone number"
                    />
                    {androidFormErrors.phone && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {androidFormErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    Website (if any)
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={androidFormData.website}
                    onChange={handleAndroidFormChange}
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              </div>

              {/* Project Overview Section */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white border-b border-secondary-200 dark:border-secondary-700 pb-2">
                  Project Overview
                </h3>
                
                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    App Name (if decided)
                  </label>
                  <input
                    type="text"
                    name="appName"
                    value={androidFormData.appName}
                    onChange={handleAndroidFormChange}
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                    placeholder="Enter your app name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    Brief Description of the App *
                  </label>
                  <textarea
                    name="appDescription"
                    value={androidFormData.appDescription}
                    onChange={handleAndroidFormChange}
                    rows="4"
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 resize-none ${
                      androidFormErrors.appDescription ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                    }`}
                    placeholder="Describe your app idea, main functionality, and purpose"
                  />
                  {androidFormErrors.appDescription && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {androidFormErrors.appDescription}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    What problem does this app solve? *
                  </label>
                  <textarea
                    name="problemSolved"
                    value={androidFormData.problemSolved}
                    onChange={handleAndroidFormChange}
                    rows="3"
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 resize-none ${
                      androidFormErrors.problemSolved ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                    }`}
                    placeholder="Explain the problem your app will solve for users"
                  />
                  {androidFormErrors.problemSolved && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {androidFormErrors.problemSolved}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    Goals/Objectives of the App
                  </label>
                  <textarea
                    name="goals"
                    value={androidFormData.goals}
                    onChange={handleAndroidFormChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 resize-none bg-white dark:bg-secondary-700"
                    placeholder="What do you want to achieve with this app?"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6 border-t border-secondary-200 dark:border-secondary-700">
                <button
                  type="submit"
                  disabled={submissionLoading}
                  className={`w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 ease-out focus:outline-none focus:ring-4 focus:ring-green-300 flex items-center justify-center gap-3 ${
                    submissionLoading ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {submissionLoading ? (
                    <>
                      <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></span>
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-2xl">send</span>
                      Submit Android App Request
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showAndroidToast && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
          <div className="bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 min-w-[320px]">
            <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">check</span>
            </div>
            <div>
              <p className="font-semibold">Request Submitted Successfully!</p>
              <p className="text-sm opacity-90">We'll review your Android app requirements and get back to you soon.</p>
            </div>
            <button
              onClick={() => setShowAndroidToast(false)}
              className="ml-auto w-6 h-6 bg-green-400 hover:bg-green-300 rounded-full flex items-center justify-center transition-colors duration-200"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      )}

      {/* iOS App Development Form Modal */}
      {isIOSFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white dark:bg-secondary-800 border-b border-secondary-200 dark:border-secondary-700 px-8 py-6 rounded-t-2xl z-20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-2xl">phone_iphone</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
                      iOS App Development Request
                    </h2>
                    <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                      Tell us about your iOS app project requirements
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeIOSForm}
                  className="w-10 h-10 bg-secondary-100 dark:bg-secondary-700 hover:bg-secondary-200 dark:hover:bg-secondary-600 rounded-lg flex items-center justify-center transition-colors duration-200"
                >
                  <span className="material-symbols-outlined text-secondary-600 dark:text-secondary-400">close</span>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleIOSFormSubmit} className="p-8 space-y-8">
              
              {/* Client Information Section */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white border-b border-secondary-200 dark:border-secondary-700 pb-2">
                  Client Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Company/Client Name *
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={iosFormData.companyName}
                      onChange={handleIOSFormChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                        iosFormErrors.companyName ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                      }`}
                      placeholder="Enter company or client name"
                    />
                    {iosFormErrors.companyName && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {iosFormErrors.companyName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      name="contactPerson"
                      value={iosFormData.contactPerson}
                      onChange={handleIOSFormChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                        iosFormErrors.contactPerson ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                      }`}
                      placeholder="Enter contact person name"
                    />
                    {iosFormErrors.contactPerson && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {iosFormErrors.contactPerson}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={iosFormData.email}
                      onChange={handleIOSFormChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                        iosFormErrors.email ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                      }`}
                      placeholder="Enter email address"
                    />
                    {iosFormErrors.email && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {iosFormErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={iosFormData.phone}
                      onChange={handleIOSFormChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                        iosFormErrors.phone ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                      }`}
                      placeholder="Enter phone number"
                    />
                    {iosFormErrors.phone && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {iosFormErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    Website (if any)
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={iosFormData.website}
                    onChange={handleIOSFormChange}
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              </div>

              {/* Project Overview Section */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white border-b border-secondary-200 dark:border-secondary-700 pb-2">
                  Project Overview
                </h3>
                
                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    App Name (if decided)
                  </label>
                  <input
                    type="text"
                    name="appName"
                    value={iosFormData.appName}
                    onChange={handleIOSFormChange}
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                    placeholder="Enter your iOS app name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    Brief Description of the App *
                  </label>
                  <textarea
                    name="appDescription"
                    value={iosFormData.appDescription}
                    onChange={handleIOSFormChange}
                    rows="4"
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none ${
                      iosFormErrors.appDescription ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                    }`}
                    placeholder="Describe your iOS app idea, main functionality, and purpose"
                  />
                  {iosFormErrors.appDescription && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {iosFormErrors.appDescription}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    What problem does this app solve? *
                  </label>
                  <textarea
                    name="problemSolved"
                    value={iosFormData.problemSolved}
                    onChange={handleIOSFormChange}
                    rows="3"
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none ${
                      iosFormErrors.problemSolved ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                    }`}
                    placeholder="Explain the problem your iOS app will solve for users"
                  />
                  {iosFormErrors.problemSolved && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {iosFormErrors.problemSolved}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    Goals/Objectives of the App
                  </label>
                  <textarea
                    name="goals"
                    value={iosFormData.goals}
                    onChange={handleIOSFormChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none bg-white dark:bg-secondary-700"
                    placeholder="What do you want to achieve with this iOS app?"
                  />
                </div>
              </div>

              {/* iOS Specific Requirements Section */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white border-b border-secondary-200 dark:border-secondary-700 pb-2">
                  iOS Specific Requirements
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Target iOS Versions
                    </label>
                    <select
                      name="targetIOSVersions"
                      value={iosFormData.targetIOSVersions}
                      onChange={handleIOSFormChange}
                      className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                    >
                      <option value="">Select iOS version support</option>
                      <option value="ios15+">iOS 15 and above</option>
                      <option value="ios16+">iOS 16 and above</option>
                      <option value="ios17+">iOS 17 and above</option>
                      <option value="latest">Latest iOS only</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Device Support
                    </label>
                    <select
                      name="deviceSupport"
                      value={iosFormData.deviceSupport}
                      onChange={handleIOSFormChange}
                      className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                    >
                      <option value="">Select device support</option>
                      <option value="iphone">iPhone only</option>
                      <option value="ipad">iPad only</option>
                      <option value="universal">Universal (iPhone & iPad)</option>
                      <option value="watch">Include Apple Watch</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    App Store Requirements
                  </label>
                  <textarea
                    name="appStoreRequirements"
                    value={iosFormData.appStoreRequirements}
                    onChange={handleIOSFormChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none bg-white dark:bg-secondary-700"
                    placeholder="Any specific App Store guidelines or requirements to consider?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    Apple Ecosystem Integration
                  </label>
                  <textarea
                    name="appleEcosystemIntegration"
                    value={iosFormData.appleEcosystemIntegration}
                    onChange={handleIOSFormChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none bg-white dark:bg-secondary-700"
                    placeholder="e.g., Siri integration, Apple Pay, HealthKit, CloudKit, etc."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6 border-t border-secondary-200 dark:border-secondary-700">
                <button
                  type="submit"
                  disabled={isSubmittingIOS}
                  className={`w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 ease-out focus:outline-none focus:ring-4 focus:ring-blue-300 flex items-center justify-center gap-3 ${
                    isSubmittingIOS ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmittingIOS ? (
                    <>
                      <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></span>
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-2xl">send</span>
                      Submit iOS App Request
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* iOS Toast Notification */}
      {showIOSToast && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
          <div className="bg-blue-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 min-w-[320px]">
            <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">check</span>
            </div>
            <div>
              <p className="font-semibold">Request Submitted Successfully!</p>
              <p className="text-sm opacity-90">We'll review your iOS app requirements and get back to you soon.</p>
            </div>
            <button
              onClick={() => setShowIOSToast(false)}
              className="ml-auto w-6 h-6 bg-blue-400 hover:bg-blue-300 rounded-full flex items-center justify-center transition-colors duration-200"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      )}

      {/* Web Development Form Modal */}
      {isWebFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white dark:bg-secondary-800 border-b border-secondary-200 dark:border-secondary-700 px-8 py-6 rounded-t-2xl z-20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-500 rounded-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-2xl">web</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
                      Web Development Request
                    </h2>
                    <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                      Tell us about your web development project requirements
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeWebForm}
                  className="w-10 h-10 bg-secondary-100 dark:bg-secondary-700 hover:bg-secondary-200 dark:hover:bg-secondary-600 rounded-lg flex items-center justify-center transition-colors duration-200"
                >
                  <span className="material-symbols-outlined text-secondary-600 dark:text-secondary-400">close</span>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleWebFormSubmit} className="p-8 space-y-8">
              
              {/* Client Information Section */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white border-b border-secondary-200 dark:border-secondary-700 pb-2">
                  Client Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Company/Client Name *
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={webFormData.companyName}
                      onChange={handleWebFormChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 ${
                        webFormErrors.companyName ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                      }`}
                      placeholder="Enter company or client name"
                    />
                    {webFormErrors.companyName && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {webFormErrors.companyName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      name="contactPerson"
                      value={webFormData.contactPerson}
                      onChange={handleWebFormChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 ${
                        webFormErrors.contactPerson ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                      }`}
                      placeholder="Enter contact person name"
                    />
                    {webFormErrors.contactPerson && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {webFormErrors.contactPerson}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={webFormData.email}
                      onChange={handleWebFormChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 ${
                        webFormErrors.email ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                      }`}
                      placeholder="Enter email address"
                    />
                    {webFormErrors.email && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {webFormErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={webFormData.phone}
                      onChange={handleWebFormChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 ${
                        webFormErrors.phone ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                      }`}
                      placeholder="Enter phone number"
                    />
                    {webFormErrors.phone && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">error</span>
                        {webFormErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    Current Website (if any)
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={webFormData.website}
                    onChange={handleWebFormChange}
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              </div>

              {/* Project Overview Section */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white border-b border-secondary-200 dark:border-secondary-700 pb-2">
                  Project Overview
                </h3>
                
                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    Project Name (if decided)
                  </label>
                  <input
                    type="text"
                    name="projectName"
                    value={webFormData.projectName}
                    onChange={handleWebFormChange}
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                    placeholder="Enter your project name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    Brief Description of the Project *
                  </label>
                  <textarea
                    name="projectDescription"
                    value={webFormData.projectDescription}
                    onChange={handleWebFormChange}
                    rows="4"
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 resize-none ${
                      webFormErrors.projectDescription ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                    }`}
                    placeholder="Describe your web project idea, main functionality, and purpose"
                  />
                  {webFormErrors.projectDescription && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {webFormErrors.projectDescription}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    What problem does this website/app solve? *
                  </label>
                  <textarea
                    name="problemSolved"
                    value={webFormData.problemSolved}
                    onChange={handleWebFormChange}
                    rows="3"
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 resize-none ${
                      webFormErrors.problemSolved ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-700'
                    }`}
                    placeholder="Explain the problem your website/app will solve for users"
                  />
                  {webFormErrors.problemSolved && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {webFormErrors.problemSolved}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    Goals/Objectives of the Project
                  </label>
                  <textarea
                    name="goals"
                    value={webFormData.goals}
                    onChange={handleWebFormChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 resize-none bg-white dark:bg-secondary-700"
                    placeholder="What do you want to achieve with this project?"
                  />
                </div>
              </div>

              {/* Web Specific Requirements Section */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white border-b border-secondary-200 dark:border-secondary-700 pb-2">
                  Web Specific Requirements
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Website Type
                    </label>
                    <select
                      name="websiteType"
                      value={webFormData.websiteType}
                      onChange={handleWebFormChange}
                      className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                    >
                      <option value="">Select website type</option>
                      <option value="business">Business Website</option>
                      <option value="ecommerce">E-commerce Store</option>
                      <option value="portfolio">Portfolio Website</option>
                      <option value="blog">Blog/News Website</option>
                      <option value="webapp">Web Application</option>
                      <option value="landing">Landing Page</option>
                      <option value="custom">Custom Solution</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Target Devices
                    </label>
                    <select
                      name="targetDevices"
                      value={webFormData.targetDevices}
                      onChange={handleWebFormChange}
                      className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                    >
                      <option value="">Select target devices</option>
                      <option value="responsive">Responsive (All Devices)</option>
                      <option value="desktop">Desktop Only</option>
                      <option value="mobile">Mobile First</option>
                      <option value="tablet">Tablet Optimized</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    Content Management System (CMS)
                  </label>
                  <select
                    name="contentManagement"
                    value={webFormData.contentManagement}
                    onChange={handleWebFormChange}
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                  >
                    <option value="">Select CMS preference</option>
                    <option value="wordpress">WordPress</option>
                    <option value="custom">Custom CMS</option>
                    <option value="headless">Headless CMS</option>
                    <option value="static">Static Site</option>
                    <option value="none">No CMS Needed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                    E-commerce Requirements
                  </label>
                  <textarea
                    name="ecommerceNeeds"
                    value={webFormData.ecommerceNeeds}
                    onChange={handleWebFormChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 resize-none bg-white dark:bg-secondary-700"
                    placeholder="e.g., Payment gateway, inventory management, shipping integration, etc."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Hosting Preference
                    </label>
                    <select
                      name="hostingPreference"
                      value={webFormData.hostingPreference}
                      onChange={handleWebFormChange}
                      className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                    >
                      <option value="">Select hosting preference</option>
                      <option value="shared">Shared Hosting</option>
                      <option value="vps">VPS Hosting</option>
                      <option value="dedicated">Dedicated Server</option>
                      <option value="cloud">Cloud Hosting</option>
                      <option value="managed">Managed Hosting</option>
                      <option value="existing">Use Existing Hosting</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                      Domain Requirements
                    </label>
                    <select
                      name="domainRequirements"
                      value={webFormData.domainRequirements}
                      onChange={handleWebFormChange}
                      className="w-full px-4 py-3 border border-secondary-300 dark:border-secondary-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white dark:bg-secondary-700"
                    >
                      <option value="">Select domain option</option>
                      <option value="new">Need New Domain</option>
                      <option value="existing">Use Existing Domain</option>
                      <option value="transfer">Transfer Domain</option>
                      <option value="subdomain">Use Subdomain</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6 border-t border-secondary-200 dark:border-secondary-700">
                <button
                  type="submit"
                  disabled={isSubmittingWeb}
                  className={`w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 ease-out focus:outline-none focus:ring-4 focus:ring-purple-300 flex items-center justify-center gap-3 ${
                    isSubmittingWeb ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmittingWeb ? (
                    <>
                      <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></span>
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-2xl">send</span>
                      Submit Web Development Request
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Web Toast Notification */}
      {showWebToast && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
          <div className="bg-purple-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 min-w-[320px]">
            <div className="w-8 h-8 bg-purple-400 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">check</span>
            </div>
            <div>
              <p className="font-semibold">Request Submitted Successfully!</p>
              <p className="text-sm opacity-90">We'll review your web development requirements and get back to you soon.</p>
            </div>
            <button
              onClick={() => setShowWebToast(false)}
              className="ml-auto w-6 h-6 bg-purple-400 hover:bg-purple-300 rounded-full flex items-center justify-center transition-colors duration-200"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Services;
