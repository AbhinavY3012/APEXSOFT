import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-secondary-900 dark:bg-secondary-950 border-t border-secondary-700 dark:border-secondary-800">
      <div className="container-custom">
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 sm:gap-3 mb-6 group">
                <div className="h-12 w-12 sm:h-14 sm:w-14 flex-shrink-0 rounded-xl p-1 sm:p-1.5 shadow-lg group-hover:shadow-xl transition-all duration-300 ease-out group-hover:scale-105">
                  <img 
                    src="/apex.png" 
                    alt="APEXSOFT TECHNOLOGY Logo" 
                    className="h-full w-full object-contain filter drop-shadow-sm"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = '<div class="h-full w-full bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-sm sm:text-base">A</div>';
                    }}
                  />
                </div>
                <div className="block">
                  <h3 className="text-sm sm:text-lg md:text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-400 dark:to-primary-600 bg-clip-text text-transparent leading-tight group-hover:scale-105 transition-transform duration-300 ease-out">
                    <span className="block sm:hidden">APEXSOFT</span>
                    <span className="hidden sm:block">APEXSOFT TECHNOLOGY</span>
                  </h3>
                  <p className="text-xs text-secondary-400 dark:text-secondary-500 font-medium hidden sm:block">
                    IT Solutions Provider
                  </p>
                </div>
              </div>
              <p className="text-secondary-300 leading-relaxed mb-6 max-w-md">
                Transforming ideas into reality with cutting-edge technology. We specialize in Android, web, and iOS development to help your business thrive in the digital age.
              </p>
              <div className="flex space-x-3">
                {/* LinkedIn */}
                <a 
                  href="https://linkedin.com/company/apexsoft-technology" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group p-3 bg-secondary-800 hover:bg-[#0077B5] rounded-xl transition-all duration-300 ease-out transform hover:scale-110 hover:shadow-lg"
                  aria-label="Follow us on LinkedIn"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>

                {/* Twitter/X */}
                <a 
                  href="https://twitter.com/apexsofttech" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group p-3 bg-secondary-800 hover:bg-[#1DA1F2] rounded-xl transition-all duration-300 ease-out transform hover:scale-110 hover:shadow-lg"
                  aria-label="Follow us on Twitter"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>

                {/* Instagram */}
                <a 
                  href="https://www.instagram.com/apexsoft_technology_pvt.ltd?igsh=ZmcxZDA3cDRnOW1z&utm_source=qr" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group p-3 bg-secondary-800 hover:bg-gradient-to-r hover:from-[#E4405F] hover:to-[#833AB4] rounded-xl transition-all duration-300 ease-out transform hover:scale-110 hover:shadow-lg"
                  aria-label="Follow us on Instagram"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                {/* GitHub */}
                <a 
                  href="https://github.com/apexsofttech" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group p-3 bg-secondary-800 hover:bg-[#333] rounded-xl transition-all duration-300 ease-out transform hover:scale-110 hover:shadow-lg"
                  aria-label="Follow us on GitHub"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>

                {/* Facebook */}
                <a 
                  href="https://facebook.com/apexsofttech" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group p-3 bg-secondary-800 hover:bg-[#1877F2] rounded-xl transition-all duration-300 ease-out transform hover:scale-110 hover:shadow-lg"
                  aria-label="Follow us on Facebook"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>

                {/* YouTube */}
                <a 
                  href="https://www.youtube.com/@ApexsoftTechnology" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group p-3 bg-secondary-800 hover:bg-[#FF0000] rounded-xl transition-all duration-300 ease-out transform hover:scale-110 hover:shadow-lg"
                  aria-label="Subscribe to our YouTube channel"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <Link 
                    to="/" 
                    className="text-secondary-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/services" 
                    className="text-secondary-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/about" 
                    className="text-secondary-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/portfolio" 
                    className="text-secondary-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/contact" 
                    className="text-secondary-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6">Services</h4>
              <ul className="space-y-3">
                <li>
                  <span className="text-secondary-300">Android Development</span>
                </li>
                <li>
                  <span className="text-secondary-300">iOS Development</span>
                </li>
                <li>
                  <span className="text-secondary-300">Web Development</span>
                </li>
                <li>
                  <span className="text-secondary-300">E-commerce Solutions</span>
                </li>
                <li>
                  <span className="text-secondary-300">UI/UX Design</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-secondary-700 dark:border-secondary-800">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex flex-wrap items-center gap-6 mb-4 md:mb-0">
              <Link 
                to="/privacy" 
                className="text-sm text-secondary-400 hover:text-primary-400 transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link 
                to="/terms" 
                className="text-sm text-secondary-400 hover:text-primary-400 transition-colors duration-200"
              >
                Terms of Service
              </Link>
              <Link 
                to="/contact" 
                className="text-sm text-secondary-400 hover:text-primary-400 transition-colors duration-200"
              >
                Contact Us
              </Link>
            </div>
            <p className="text-sm text-secondary-400">
              © 2024 APEXSOFT TECHNOLOGY PVT LTD. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
