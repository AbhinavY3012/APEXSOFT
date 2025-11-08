import React, { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useFormSubmission } from '../hooks/usePublicData';

const Careers = () => {
  const { elementRef: openingsRef, isVisible: openingsVisible } = useScrollAnimation();
  const { loading: submissionLoading, error: submissionError, success: submissionSuccess, submitJobApplication, submitInternshipApplication } = useFormSubmission();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formType, setFormType] = useState('job'); // 'job' or 'internship'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactNumber: '',
    domain: '',
    duration: '',
    resume: null
  });
  const [errors, setErrors] = useState({});
  const [showToast, setShowToast] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'resume') {
      const file = files[0];
      if (file && file.type === 'application/pdf') {
        setFormData(prev => ({ ...prev, [name]: file }));
      } else if (file) {
        setErrors(prev => ({ ...prev, [name]: 'Please select a PDF file only' }));
        return;
      }
    } else if (name === 'contactNumber') {
      // Only allow numbers and limit to 10 digits
      const numericValue = value.replace(/\D/g, '').slice(0, 10);
      setFormData(prev => ({ ...prev, [name]: numericValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = 'Contact number is required';
    } else if (formData.contactNumber.length !== 10) {
      newErrors.contactNumber = 'Contact number must be exactly 10 digits';
    }
    if (!formData.domain) newErrors.domain = 'Domain is required';
    // Only validate duration for internship applications
    if (formType === 'internship' && !formData.duration) {
      newErrors.duration = 'Duration is required';
    }
    if (!formData.resume) newErrors.resume = 'Resume is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      try {
        // Prepare application data for Firebase
        const applicationData = {
          applicantName: formData.name,
          email: formData.email,
          phone: formData.contactNumber,
          domain: formData.domain,
          duration: formData.duration,
          resumeFileName: formData.resume?.name || '',
          applicationType: formType, // 'job' or 'internship'
          status: 'pending'
        };

        console.log('Submitting application data:', applicationData);

        let result;
        if (formType === 'job') {
          result = await submitJobApplication(applicationData);
        } else {
          result = await submitInternshipApplication(applicationData);
        }

        console.log('Submission result:', result);

        if (result && result.success) {
          console.log(`${formType} application submitted successfully with ID:`, result.id);
          
          // Reset form and close modal
          setFormData({ name: '', email: '', contactNumber: '', domain: '', duration: '', resume: null });
          setErrors({});
          setIsFormOpen(false);
          
          // Show success message
          setShowToast(true);
          setTimeout(() => setShowToast(false), 3000);
          
          alert(`Your ${formType} application has been submitted successfully! Application ID: ${result.id}. We will contact you soon.`);
        } else {
          console.error('Submission failed:', result);
          alert('Error submitting application. Please try again.');
        }
      } catch (error) {
        console.error('Error submitting application:', error);
        alert('There was an error submitting your application. Please try again.');
      }
    } else {
      setErrors(newErrors);
    }
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setFormData({ name: '', email: '', contactNumber: '', domain: '', duration: '', resume: null });
    setErrors({});
  };
  
  const jobOpenings = [
    {
      title: "Software Engineer",
      description: "Develop and maintain high-quality software solutions for our clients using cutting-edge technologies.",
      location: "Sangli, Maharashtra",
      type: "Full-time",
      experience: "2-5 years",
      skills: ["React", "Node.js", "Python", "AWS"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_KxJ3QG5G67bYItI98R2Fglo9n0zOYyPwe4HObsAUDZRP39XTueS-gJvfruneRbWfKqPauVK35rOo34YTsEyFx5bgTQYXOpVTz-5M9S1W3nWSzyIuJUpDipOqQ7eYraVZ7KYNfT_tFqOHuXPBSmr0hB7dFk1_jFqs5lBiqcv5rcLw7evFQrJpRDPoRhaT2Ju2bOfb8DH_DaVeHCiLy9DJCxyrwpd4hD4wXux9wHFnbXefh4W2bj7A8h6Grw7DZa541bP_CPQdcm4"
    },
    {
      title: "UI/UX Designer",
      description: "Create intuitive and visually appealing user interfaces for web and mobile applications.",
      location: "Sangli, Maharashtra",
      type: "Full-time",
      experience: "1-3 years",
      skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7g-QO_QDEE4l_9RqexbPMwh6Ozilpsw_EYm1zjZVxEoQaWQGUiPN7XzqeZP2zymFjxcEX6rM7WnhZXBdO-NWoVUUNqBkJDqPHr4hG9qQWxvo0FlQtvKi_f5Q9MNvkV26vP0dJnrEDCvTCfgXUXM0XEESDw2cAL3YXpqp8YF_NOcM21Jn_-rszKTxk8UcGZs-52lvS420UPv4FbQmzg2JpSAkZpX7bfgFZO_DAiz6YllVAJHWrE_gZ2AxenKqEWUzxHQomTmoYxg4"
    },
    {
      title: "Project Manager",
      description: "Lead and manage IT projects, ensuring timely delivery and client satisfaction.",
      location: "Sangli, Maharashtra",
      type: "Full-time",
      experience: "3-6 years",
      skills: ["Agile", "Scrum", "JIRA", "Team Leadership"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgOnfVzyUOWfCjjDQOuYaQOK1Q_aId55-aoK2Ya0K7x-TXiD5V0ujKlLbM515npeeKzquj0_zZaUqJnklm5rIST4byT6SHyNtjQIser4HaIzVwxl-pxjsDGj3wrAztCfAUzdJaiY8Hg1CgFOHadtI5AoUGQJ-RNBmlb6MNvVSdGvLDre2y-KP5THALQfSDfRDQs-WOjQNqhpqFTlEzJWKqoSo4Fx9uqWk9aYBoMUwyu75ZexmNwBA9BHyHMlAyUWouuL-0_-M-mE0"
    }
  ];

  const internshipPrograms = [
    {
      duration: "1 Month",
      title: "Short-term Internship",
      description: "Perfect for students looking to gain quick exposure to the tech industry and learn basic development skills.",
      features: ["Basic programming concepts", "Introduction to development tools", "Mentorship program", "Certificate of completion"],
      color: "bg-blue-500"
    },
    {
      duration: "3 Months",
      title: "Standard Internship",
      description: "Comprehensive program covering full-stack development with hands-on project experience.",
      features: ["Full-stack development", "Real project work", "Team collaboration", "Technical workshops", "Industry best practices"],
      color: "bg-green-500"
    },
    {
      duration: "6 Months",
      title: "Extended Internship",
      description: "In-depth training program with specialization in specific technologies and advanced project involvement.",
      features: ["Technology specialization", "Advanced project development", "Client interaction", "Leadership opportunities", "Performance evaluation", "Job placement assistance"],
      color: "bg-purple-500"
    },
    {
      duration: "11 Months",
      title: "Professional Training Program",
      description: "Comprehensive professional development program with potential for full-time employment.",
      features: ["Complete professional training", "Multiple project cycles", "Cross-functional exposure", "Advanced certifications", "Soft skills development", "Pre-placement training"],
      color: "bg-orange-500"
    }
  ];

  const benefits = [
    { icon: "work", title: "Competitive Salary" },
    { icon: "trending_up", title: "Professional Development" },
    { icon: "favorite", title: "Health & Wellness" },
    { icon: "groups", title: "Team Building Activities" },
    { icon: "attach_money", title: "Performance Bonuses" },
    { icon: "event", title: "Flexible Work Hours" }
  ];


  return (
    <div className="relative flex min-h-screen w-full flex-col">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-background-dark dark:text-background-light mb-4">
            Join Our Team
          </h2>
          <p className="text-lg text-background-dark/70 dark:text-background-light/70">
            Explore exciting career opportunities at APEXSOFT TECHNOLOGY PVT LTD. and become part of a dynamic and innovative team.
          </p>
        </div>
      </section>

      {/* Internship Programs */}
      <section className="py-16 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-background-dark dark:text-background-light mb-4">
              Internship Programs
            </h3>
            <p className="text-lg text-background-dark/70 dark:text-background-light/70 max-w-3xl mx-auto">
              Join our comprehensive internship programs designed to kickstart your career in technology. Choose from flexible durations that fit your academic schedule and career goals.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {internshipPrograms.map((program, index) => (
              <div key={index} className="card p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 relative overflow-hidden">
                {/* Duration Badge */}
                <div className={`${program.color} text-white px-4 py-2 rounded-full text-sm font-bold mb-4 inline-block`}>
                  {program.duration}
                </div>
                
                {/* Program Title */}
                <h4 className="text-xl font-bold text-background-dark dark:text-background-light mb-3">
                  {program.title}
                </h4>
                
                {/* Description */}
                <p className="text-background-dark/70 dark:text-background-light/70 mb-4 text-sm leading-relaxed">
                  {program.description}
                </p>
                
                {/* Features */}
                <div className="mb-6">
                  <h5 className="font-semibold text-background-dark dark:text-background-light mb-2 text-sm">
                    What you'll learn:
                  </h5>
                  <ul className="space-y-1">
                    {program.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-xs text-background-dark/60 dark:text-background-light/60">
                        <span className="material-symbols-outlined text-primary text-sm mt-0.5">check_circle</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                
                {/* Decorative Element */}
                <div className={`absolute top-0 right-0 w-20 h-20 ${program.color} opacity-10 rounded-full -translate-y-10 translate-x-10`}></div>
              </div>
            ))}
          </div>
          
          {/* Apply Button Above Why Choose Section */}
          <div className="mt-12 text-center">
            <button 
              onClick={() => {
                setFormType('internship');
                setIsFormOpen(true);
              }}
              className="group bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 ease-out focus:outline-none focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-700 flex items-center gap-3 mx-auto mb-8"
            >
              <span className="material-symbols-outlined text-2xl">school</span>
              <span>Apply for Internship</span>
              <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform duration-200">arrow_forward</span>
            </button>
          </div>

          {/* Additional Info */}
          <div className="mt-4 text-center">
            <div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-lg max-w-4xl mx-auto">
              <h4 className="text-xl font-bold text-background-dark dark:text-background-light mb-3">
                Why Choose Our Internship Program?
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div className="text-center">
                  <span className="material-symbols-outlined text-primary text-3xl mb-2 block">school</span>
                  <h5 className="font-semibold text-background-dark dark:text-background-light mb-1">Learn from Experts</h5>
                  <p className="text-sm text-background-dark/60 dark:text-background-light/60">Work alongside experienced professionals</p>
                </div>
                <div className="text-center">
                  <span className="material-symbols-outlined text-primary text-3xl mb-2 block">workspace_premium</span>
                  <h5 className="font-semibold text-background-dark dark:text-background-light mb-1">Real Projects</h5>
                  <p className="text-sm text-background-dark/60 dark:text-background-light/60">Gain hands-on experience with actual client work</p>
                </div>
                <div className="text-center">
                  <span className="material-symbols-outlined text-primary text-3xl mb-2 block">trending_up</span>
                  <h5 className="font-semibold text-background-dark dark:text-background-light mb-1">Career Growth</h5>
                  <p className="text-sm text-background-dark/60 dark:text-background-light/60">Potential for full-time employment opportunities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section 
        ref={openingsRef}
        className="py-20 bg-gradient-to-br from-secondary-50 via-primary-50/30 to-accent-50/20 dark:from-secondary-900 dark:via-primary-900/30 dark:to-accent-900/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
            openingsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-2xl">work</span>
              </div>
              <h3 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                Current Openings
              </h3>
            </div>
            <p className="text-lg text-secondary-600 dark:text-secondary-400 max-w-3xl mx-auto">
              Join our dynamic team and be part of innovative projects that shape the future of technology. 
              We offer competitive packages and growth opportunities.
            </p>
          </div>
          
          <div className="grid gap-8 lg:gap-12">
            {jobOpenings.map((job, index) => (
              <div 
                key={index} 
                className={`group relative overflow-hidden transition-all duration-700 ease-out ${
                  openingsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="card p-8 hover:shadow-2xl transition-all duration-500 ease-out transform hover:scale-[1.02] hover:-translate-y-2 relative overflow-hidden">
                  {/* Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 via-transparent to-accent-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10 flex flex-col lg:flex-row items-start gap-8">
                    {/* Job Content */}
                    <div className="flex-1 space-y-6">
                      {/* Header */}
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <h4 className="text-2xl font-bold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                            {job.title}
                          </h4>
                          <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium rounded-full">
                            {job.type}
                          </span>
                        </div>
                        <p className="text-secondary-600 dark:text-secondary-300 leading-relaxed">
                          {job.description}
                        </p>
                      </div>

                      {/* Job Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-secondary-100 dark:bg-secondary-800 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-secondary-600 dark:text-secondary-400 text-lg">location_on</span>
                          </div>
                          <div>
                            <p className="text-sm text-secondary-500 dark:text-secondary-400">Location</p>
                            <p className="font-medium text-secondary-900 dark:text-white">{job.location}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-secondary-100 dark:bg-secondary-800 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-secondary-600 dark:text-secondary-400 text-lg">schedule</span>
                          </div>
                          <div>
                            <p className="text-sm text-secondary-500 dark:text-secondary-400">Experience</p>
                            <p className="font-medium text-secondary-900 dark:text-white">{job.experience}</p>
                          </div>
                        </div>
                      </div>

                      {/* Skills */}
                      <div>
                        <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-3">Required Skills:</p>
                        <div className="flex flex-wrap gap-2">
                          {job.skills.map((skill, skillIndex) => (
                            <span 
                              key={skillIndex}
                              className="px-3 py-1.5 bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300 text-sm font-medium rounded-lg hover:bg-accent-200 dark:hover:bg-accent-800/50 transition-colors duration-200"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Apply Button */}
                      <div className="pt-4">
                        <button 
                          onClick={() => {
                            setFormType('job');
                            setIsFormOpen(true);
                          }}
                          className="group/btn bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-out focus:outline-none focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-700 flex items-center gap-2"
                        >
                          <span>Apply For Job</span>
                          <span className="material-symbols-outlined text-lg group-hover/btn:translate-x-1 transition-transform duration-200">arrow_forward</span>
                        </button>
                      </div>

                    </div>

                    {/* Job Image */}
                    <div className="w-full lg:w-80 h-64 relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-500">
                      <div 
                        className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700 ease-out"
                        style={{ backgroundImage: `url('${job.image}')` }}
                      ></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Benefits & Perks */}
      <section className="py-16 bg-background-light/50 dark:bg-background-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-background-dark dark:text-background-light mb-12 text-center">
            Benefits & Perks
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-4 p-4">
                <span className="material-symbols-outlined text-primary text-4xl">{benefit.icon}</span>
                <h4 className="text-lg font-semibold text-background-dark dark:text-background-light">
                  {benefit.title}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white dark:bg-secondary-800 border-b border-secondary-200 dark:border-secondary-700 px-8 py-6 rounded-t-2xl z-20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-2xl">
                      {formType === 'internship' ? 'school' : 'work'}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
                      {formType === 'internship' ? 'Internship Application' : 'Job Application'}
                    </h2>
                    <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                      {formType === 'internship' 
                        ? 'Join our innovative team and kickstart your career'
                        : 'Join our innovative team and advance your career'
                      }
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeForm}
                  className="w-10 h-10 bg-secondary-100 dark:bg-secondary-700 hover:bg-secondary-200 dark:hover:bg-secondary-600 rounded-lg flex items-center justify-center transition-colors duration-200"
                >
                  <span className="material-symbols-outlined text-secondary-600 dark:text-secondary-400">close</span>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmit} className="p-8 space-y-6 relative z-10">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300">
                  Full Name *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-secondary-400 text-xl">person</span>
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white placeholder-secondary-400 ${
                      errors.name ? 'border-red-500' : 'border-secondary-300 dark:border-secondary-600'
                    }`}
                    placeholder="Enter your full name"
                  />
                </div>
                {errors.name && (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">error</span>
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300">
                  Email Address *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-secondary-400 text-xl">email</span>
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white placeholder-secondary-400 ${
                      errors.email ? 'border-red-500' : 'border-secondary-300 dark:border-secondary-600'
                    }`}
                    placeholder="Enter your email address"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">error</span>
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Contact Number Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300">
                  Contact Number *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-secondary-400 text-xl">phone</span>
                  </div>
                  <input
                    type="tel"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleInputChange}
                    maxLength={10}
                    className={`w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white placeholder-secondary-400 ${
                      errors.contactNumber ? 'border-red-500' : 'border-secondary-300 dark:border-secondary-600'
                    }`}
                    placeholder="Enter 10-digit contact number"
                  />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <span className="text-xs text-secondary-400">
                      {formData.contactNumber.length}/10
                    </span>
                  </div>
                </div>
                {errors.contactNumber && (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">error</span>
                    {errors.contactNumber}
                  </p>
                )}
              </div>

              {/* Domain Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300">
                  Domain *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-secondary-400 text-xl">code</span>
                  </div>
                  <select
                    name="domain"
                    value={formData.domain}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white ${
                      errors.domain ? 'border-red-500' : 'border-secondary-300 dark:border-secondary-600'
                    }`}
                  >
                    <option value="">Select your preferred domain</option>
                    <option value="android">Android Development</option>
                    <option value="ios">iOS Development</option>
                    <option value="web">Web Development</option>
                    <option value="uiux">UI/UX Design</option>
                  </select>
                </div>
                {errors.domain && (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">error</span>
                    {errors.domain}
                  </p>
                )}
              </div>

              {/* Duration Field - Only for Internship Applications */}
              {formType === 'internship' && (
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300">
                    Duration *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-secondary-400 text-xl">schedule</span>
                    </div>
                    <select
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      className={`w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white ${
                        errors.duration ? 'border-red-500' : 'border-secondary-300 dark:border-secondary-600'
                      }`}
                    >
                      <option value="">Select internship duration</option>
                      <option value="1">1 Month</option>
                      <option value="3">3 Months</option>
                      <option value="6">6 Months</option>
                      <option value="11">11 Months</option>
                    </select>
                  </div>
                  {errors.duration && (
                    <p className="text-red-500 text-sm flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {errors.duration}
                    </p>
                  )}
                </div>
              )}

              {/* Resume Upload Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-secondary-700 dark:text-secondary-300">
                  Resume (PDF only) *
                </label>
                <div className="relative">
                  <div className="flex items-center justify-center w-full">
                    <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200 ${
                      errors.resume ? 'border-red-500 bg-red-50 dark:bg-red-900/10' : 'border-secondary-300 dark:border-secondary-600 bg-secondary-50 dark:bg-secondary-800/50 hover:bg-secondary-100 dark:hover:bg-secondary-700/50'
                    }`}>
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <span className="material-symbols-outlined text-secondary-400 text-3xl mb-2">upload_file</span>
                        {formData.resume ? (
                          <div className="text-center">
                            <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                              {formData.resume.name}
                            </p>
                            <p className="text-xs text-secondary-500 dark:text-secondary-400">
                              {(formData.resume.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        ) : (
                          <div className="text-center">
                            <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                              Click to upload resume
                            </p>
                            <p className="text-xs text-secondary-500 dark:text-secondary-400">
                              PDF files only (Max 10MB)
                            </p>
                          </div>
                        )}
                      </div>
                      <input
                        type="file"
                        name="resume"
                        accept=".pdf"
                        onChange={handleInputChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
                {errors.resume && (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">error</span>
                    {errors.resume}
                  </p>
                )}
              </div>

              {/* Form Actions */}
              <div className="flex gap-4 pt-6 border-t border-secondary-200 dark:border-secondary-700">
                <button
                  type="button"
                  onClick={closeForm}
                  className="flex-1 px-6 py-3 border border-secondary-300 dark:border-secondary-600 text-secondary-700 dark:text-secondary-300 rounded-xl font-semibold hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submissionLoading}
                  className="flex-1 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {submissionLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-xl">send</span>
                      Submit Application
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
          <div className="bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 min-w-[300px]">
            <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">check</span>
            </div>
            <div>
              <p className="font-semibold">Success!</p>
              <p className="text-sm opacity-90">Application submitted successfully</p>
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

export default Careers;
