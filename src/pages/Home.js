import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import AnimatedCounter from '../components/AnimatedCounter';

const Home = () => {
  const { elementRef: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const { elementRef: servicesRef, isVisible: servicesVisible } = useScrollAnimation();
  const { elementRef: testimonialsRef, isVisible: testimonialsVisible } = useScrollAnimation();
  const { elementRef: aboutRef, isVisible: aboutVisible } = useScrollAnimation();
  
  const scrollContainerRef = useRef(null);
  
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const isMobile = window.innerWidth < 640;
      const isTablet = window.innerWidth < 1024;
      const scrollAmount = isMobile ? -288 : isTablet ? -320 : -384; // Responsive scroll distance
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  
  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const isMobile = window.innerWidth < 640;
      const isTablet = window.innerWidth < 1024;
      const scrollAmount = isMobile ? 288 : isTablet ? 320 : 384; // Responsive scroll distance
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed" 
          style={{
            backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBcJB1sqvuwET9HS4wn9FUGM40-Tg2SPKhl_j4chLo30OHJsfxTT-lLoj8VbZvVnFiJIlEQFenDPDVS_0Xk_ri00kAWKkUVB5ItJ3_KbsNiHM3ouQwEV5FnAucsPDfco1QVR_KIzwDLBskGgUggl80ZJ5rNg8izVUKb56WnTwT2fsHzIyP6h7uV6t-Eb-TJibp2PBGiNks7yWFOSJFqYxFX5vlgressyGfeotaKvZBOFzMYXOg-ktoh2AjJRn1HXC6GSUl6B8SwzMw")'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent"></div>
        
        <div 
          ref={heroRef}
          className={`relative container-custom text-center text-white transition-all duration-1000 ease-out ${
            heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-shadow-lg">
              Your Vision,{' '}
              <span className="text-gradient bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                Our Expertise
              </span>
            </h1>
            <p className="mx-auto mt-6 sm:mt-8 max-w-4xl text-lg sm:text-xl lg:text-2xl text-gray-200 leading-relaxed px-4 sm:px-0">
              APEXSOFT TECHNOLOGY PVT LTD. is a leading IT solutions provider specializing in Android, web, and iOS development. We transform your ideas into reality with cutting-edge technology and a commitment to excellence.
            </p>
            <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link 
                to="/services"
                className="btn-primary text-lg px-8 py-4 rounded-full shadow-2xl hover:shadow-glow-lg transform hover:scale-105 transition-all duration-300 ease-out"
              >
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="section-padding bg-gradient-secondary">
        <div className="container-custom">
          <div 
            className={`text-center transition-all duration-1000 ease-out ${
              servicesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-secondary-900 dark:text-white">
              Comprehensive{' '}
              <span className="text-gradient">IT Solutions</span>
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-xl text-secondary-600 dark:text-secondary-400 leading-relaxed">
              We offer a wide range of IT services tailored to meet your specific needs. Our team of experienced developers and designers are dedicated to delivering high-quality solutions that drive your business forward.
            </p>
          </div>
          
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Android Development Card */}
            <div 
              className={`card-hover group transition-all duration-700 ease-out ${
                servicesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.1s' }}
            >
              <div className="relative overflow-hidden">
                <img 
                  alt="Android Development" 
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src="/androidd.jpeg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="material-symbols-outlined text-4xl">android</span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                  Android Development
                </h3>
                <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed">
                  Crafting innovative and user-friendly Android applications that engage your audience and enhance your brand presence.
                </p>
                <div className="mt-6">
                  <Link to="/services" className="btn-ghost group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20">
                    Learn More
                    <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform duration-200">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Web Development Card */}
            <div 
              className={`card-hover group transition-all duration-700 ease-out ${
                servicesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              <div className="relative overflow-hidden">
                <img 
                  alt="Web Development" 
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src="/web.jpg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="material-symbols-outlined text-4xl">web</span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                  Web Development
                </h3>
                <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed">
                  Building responsive and dynamic websites that are optimized for performance and user experience.
                </p>
                <div className="mt-6">
                  <Link to="/services" className="btn-ghost group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20">
                    Learn More
                    <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform duration-200">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* iOS Development Card */}
            <div 
              className={`card-hover group transition-all duration-700 ease-out ${
                servicesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.3s' }}
            >
              <div className="relative overflow-hidden">
                <img 
                  alt="iOS Development" 
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src="/ios.png"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="material-symbols-outlined text-4xl">phone_iphone</span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                  iOS Development
                </h3>
                <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed">
                  Developing seamless and intuitive iOS applications that deliver exceptional performance and user satisfaction.
                </p>
                <div className="mt-6">
                  <Link to="/services" className="btn-ghost group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20">
                    Learn More
                    <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform duration-200">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section ref={testimonialsRef} className="section-padding bg-surface-light dark:bg-surface-dark">
        <div className="container-custom">
          <div 
            className={`text-center transition-all duration-1000 ease-out ${
              testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-secondary-900 dark:text-white px-4 sm:px-0">
              What Our{' '}
              <span className="text-gradient">Clients Say</span>
            </h2>
            <p className="mx-auto mt-4 sm:mt-6 max-w-3xl text-lg sm:text-xl text-secondary-600 dark:text-secondary-400 leading-relaxed px-4 sm:px-0">
              We pride ourselves on delivering exceptional service and building lasting relationships with our clients.
            </p>
          </div>
          
          <div className="mt-16 relative">
            {/* Left Arrow */}
            <button
              onClick={scrollLeft}
              className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-10 p-2 sm:p-3 bg-white dark:bg-secondary-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 border border-secondary-200 dark:border-secondary-600"
              aria-label="Scroll left"
            >
              <span className="material-symbols-outlined text-secondary-700 dark:text-secondary-300 text-lg sm:text-xl">chevron_left</span>
            </button>
            
            {/* Right Arrow */}
            <button
              onClick={scrollRight}
              className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-10 p-2 sm:p-3 bg-white dark:bg-secondary-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 border border-secondary-200 dark:border-secondary-600"
              aria-label="Scroll right"
            >
              <span className="material-symbols-outlined text-secondary-700 dark:text-secondary-300 text-lg sm:text-xl">chevron_right</span>
            </button>
            
            <div ref={scrollContainerRef} className="overflow-x-auto scrollbar-hide mx-8 sm:mx-12">
              <div className="flex gap-4 sm:gap-6 lg:gap-8 pb-4" style={{ width: 'max-content' }}>
              {/* Testimonial 1 */}
              <div 
                className={`card-hover group transition-all duration-700 ease-out flex-shrink-0 w-72 sm:w-80 lg:w-96 ${
                  testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.1s' }}
              >
              <div className="p-4 sm:p-6 lg:p-8">
                <div className="mb-4 sm:mb-6">
                  <div className="flex text-primary-500 mb-3 sm:mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-lg sm:text-xl">star</span>
                    ))}
                  </div>
                  <p className="text-sm sm:text-base lg:text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed italic">
                    "Apexsoft Technology transformed our online presence. Their team was professional, responsive, and delivered a product that exceeded our expectations. Highly recommended!"
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img 
                      alt="Client Logo" 
                      className="h-16 w-16 rounded-full object-cover ring-4 ring-primary-100 dark:ring-primary-900/50" 
                      src="https://ui-avatars.com/api/?name=Rahul+Joshi&background=6366f1&color=ffffff&size=150&rounded=true"
                    />
                  </div>
                  <div className="ml-4">
                    <p className="text-base sm:text-lg font-bold text-secondary-900 dark:text-white">Rahul Joshi</p>
                  </div>
                </div>
              </div>
            </div>

              {/* Testimonial 2 */}
              <div 
                className={`card-hover group transition-all duration-700 ease-out flex-shrink-0 w-72 sm:w-80 lg:w-96 ${
                  testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.2s' }}
              >
              <div className="p-8">
                <div className="mb-6">
                  <div className="flex text-primary-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-xl">star</span>
                    ))}
                  </div>
                  <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed italic">
                    "Working with Apexsoft was a breeze. They understood our needs perfectly and developed a custom solution that streamlined our operations. Their expertise is top-notch."
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img 
                      alt="Client Logo" 
                      className="h-16 w-16 rounded-full object-cover ring-4 ring-primary-100 dark:ring-primary-900/50" 
                      src="https://ui-avatars.com/api/?name=Sandeep+Gaikwad&background=8b5cf6&color=ffffff&size=150&rounded=true"
                    />
                  </div>
                  <div className="ml-4">
                    <p className="text-lg font-bold text-secondary-900 dark:text-white">Sandeep Gaikwad</p>
                  </div>
                </div>
              </div>
            </div>

              {/* Testimonial 3 */}
              <div 
                className={`card-hover group transition-all duration-700 ease-out flex-shrink-0 w-72 sm:w-80 lg:w-96 ${
                  testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.3s' }}
              >
              <div className="p-8">
                <div className="mb-6">
                  <div className="flex text-primary-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-xl">star</span>
                    ))}
                  </div>
                  <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed italic">
                    "The mobile app they developed for us has been a game-changer. It's user-friendly, robust, and has significantly improved our customer engagement. Fantastic work!"
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img 
                      alt="Client Logo" 
                      className="h-16 w-16 rounded-full object-cover ring-4 ring-primary-100 dark:ring-primary-900/50" 
                      src="https://ui-avatars.com/api/?name=Tejas+Gokhale&background=06b6d4&color=ffffff&size=150&rounded=true"
                    />
                  </div>
                  <div className="ml-4">
                    <p className="text-lg font-bold text-secondary-900 dark:text-white">Tejas Gokhale</p>
                  </div>
                </div>
              </div>
            </div>

              {/* Testimonial 4 */}
              <div 
                className={`card-hover group transition-all duration-700 ease-out flex-shrink-0 w-72 sm:w-80 lg:w-96 ${
                  testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.4s' }}
              >
              <div className="p-8">
                <div className="mb-6">
                  <div className="flex text-primary-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-xl">star</span>
                    ))}
                  </div>
                  <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed italic">
                    "Exceptional service and innovative solutions! Apexsoft helped us digitize our entire business process. The team's dedication and technical expertise are truly commendable."
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img 
                      alt="Client Logo" 
                      className="h-16 w-16 rounded-full object-cover ring-4 ring-primary-100 dark:ring-primary-900/50" 
                      src="https://ui-avatars.com/api/?name=Priya+Patil&background=ec4899&color=ffffff&size=150&rounded=true"
                    />
                  </div>
                  <div className="ml-4">
                    <p className="text-lg font-bold text-secondary-900 dark:text-white">Priya Patil</p>
                  </div>
                </div>
              </div>
            </div>

              {/* Testimonial 5 */}
              <div 
                className={`card-hover group transition-all duration-700 ease-out flex-shrink-0 w-72 sm:w-80 lg:w-96 ${
                  testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.5s' }}
              >
              <div className="p-8">
                <div className="mb-6">
                  <div className="flex text-primary-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-xl">star</span>
                    ))}
                  </div>
                  <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed italic">
                    "Outstanding web development services! They created a beautiful, responsive website that perfectly represents our brand. The project was completed on time and within budget."
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img 
                      alt="Client Logo" 
                      className="h-16 w-16 rounded-full object-cover ring-4 ring-primary-100 dark:ring-primary-900/50" 
                      src="https://ui-avatars.com/api/?name=Amit+Kulkarni&background=10b981&color=ffffff&size=150&rounded=true"
                    />
                  </div>
                  <div className="ml-4">
                    <p className="text-lg font-bold text-secondary-900 dark:text-white">Amit Kulkarni</p>
                  </div>
                </div>
              </div>
            </div>

              {/* Testimonial 6 */}
              <div 
                className={`card-hover group transition-all duration-700 ease-out flex-shrink-0 w-72 sm:w-80 lg:w-96 ${
                  testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.6s' }}
              >
              <div className="p-8">
                <div className="mb-6">
                  <div className="flex text-primary-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-xl">star</span>
                    ))}
                  </div>
                  <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed italic">
                    "Apexsoft delivered beyond our expectations. Their Android app development skills are remarkable, and the support team is always ready to help. Highly satisfied with their services."
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img 
                      alt="Client Logo" 
                      className="h-16 w-16 rounded-full object-cover ring-4 ring-primary-100 dark:ring-primary-900/50" 
                      src="https://ui-avatars.com/api/?name=Sneha+Deshmukh&background=f59e0b&color=ffffff&size=150&rounded=true"
                    />
                  </div>
                  <div className="ml-4">
                    <p className="text-lg font-bold text-secondary-900 dark:text-white">Sneha Deshmukh</p>
                  </div>
                </div>
              </div>
            </div>

              {/* Testimonial 7 */}
              <div 
                className={`card-hover group transition-all duration-700 ease-out flex-shrink-0 w-72 sm:w-80 lg:w-96 ${
                  testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.7s' }}
              >
              <div className="p-8">
                <div className="mb-6">
                  <div className="flex text-primary-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-xl">star</span>
                    ))}
                  </div>
                  <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed italic">
                    "Professional, reliable, and innovative - that's Apexsoft Technology! They developed a comprehensive e-commerce platform for us that has boosted our online sales significantly."
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img 
                      alt="Client Logo" 
                      className="h-16 w-16 rounded-full object-cover ring-4 ring-primary-100 dark:ring-primary-900/50" 
                      src="https://ui-avatars.com/api/?name=Vikram+Shinde&background=ef4444&color=ffffff&size=150&rounded=true"
                    />
                  </div>
                  <div className="ml-4">
                    <p className="text-lg font-bold text-secondary-900 dark:text-white">Vikram Shinde</p>
                  </div>
                </div>
              </div>
            </div>

              {/* Testimonial 8 */}
              <div 
                className={`card-hover group transition-all duration-700 ease-out flex-shrink-0 w-72 sm:w-80 lg:w-96 ${
                  testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.8s' }}
              >
              <div className="p-8">
                <div className="mb-6">
                  <div className="flex text-primary-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-xl">star</span>
                    ))}
                  </div>
                  <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed italic">
                    "Excellent iOS app development! The team at Apexsoft created a sleek, user-friendly app that our customers love. Their attention to detail and quality is impressive."
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img 
                      alt="Client Logo" 
                      className="h-16 w-16 rounded-full object-cover ring-4 ring-primary-100 dark:ring-primary-900/50" 
                      src="https://ui-avatars.com/api/?name=Pooja+Jadhav&background=8b5cf6&color=ffffff&size=150&rounded=true"
                    />
                  </div>
                  <div className="ml-4">
                    <p className="text-lg font-bold text-secondary-900 dark:text-white">Pooja Jadhav</p>
                  </div>
                </div>
              </div>
            </div>

              {/* Testimonial 9 */}
              <div 
                className={`card-hover group transition-all duration-700 ease-out flex-shrink-0 w-72 sm:w-80 lg:w-96 ${
                  testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.9s' }}
              >
              <div className="p-8">
                <div className="mb-6">
                  <div className="flex text-primary-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-xl">star</span>
                    ))}
                  </div>
                  <p className="text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed italic">
                    "Amazing technical support and project management! Apexsoft handled our complex requirements with ease and delivered a solution that perfectly fits our business needs."
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img 
                      alt="Client Logo" 
                      className="h-16 w-16 rounded-full object-cover ring-4 ring-primary-100 dark:ring-primary-900/50" 
                      src="https://ui-avatars.com/api/?name=Anil+Bhosale&background=06b6d4&color=ffffff&size=150&rounded=true"
                    />
                  </div>
                  <div className="ml-4">
                    <p className="text-lg font-bold text-secondary-900 dark:text-white">Anil Bhosale</p>
                  </div>
                </div>
              </div>
            </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="section-padding bg-primary-600">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                <AnimatedCounter end={30} suffix="+" className="text-white" />
              </div>
              <p className="text-primary-100 font-medium">Projects Completed</p>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                <AnimatedCounter end={25} suffix="+" className="text-white" />
              </div>
              <p className="text-primary-100 font-medium">Happy Clients</p>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                <AnimatedCounter end={4} suffix="+" className="text-white" />
              </div>
              <p className="text-primary-100 font-medium">Years Experience</p>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                <AnimatedCounter end={24} suffix="/7" className="text-white" />
              </div>
              <p className="text-primary-100 font-medium">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="section-padding bg-gradient-secondary">
        <div className="container-custom">
          <div 
            className={`lg:text-center transition-all duration-1000 ease-out ${
              aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-secondary-900 dark:text-white">
              About{' '}
              <span className="text-gradient">APEXSOFT TECHNOLOGY</span>
            </h2>
          </div>
          <div className="mt-12 max-w-4xl mx-auto">
            <div 
              className={`transition-all duration-1000 ease-out ${
                aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              <p className="text-xl text-secondary-600 dark:text-secondary-400 leading-relaxed text-center">
                At APEXSOFT TECHNOLOGY PVT LTD., we are passionate about technology and its potential to transform businesses. With a focus on innovation and client satisfaction, we strive to deliver solutions that exceed expectations. Our team comprises skilled professionals with a deep understanding of the latest technologies and industry best practices. We are committed to building long-term partnerships with our clients, providing ongoing support and guidance to ensure their success.
              </p>
              <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/about" className="btn-primary">
                  Learn More About Us
                </Link>
                <Link to="/contact" className="btn-outline">
                  Start Your Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
