import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const Logo = () => (
    <div className="flex items-center gap-2 sm:gap-3 group">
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
        <h2 className="text-sm sm:text-lg md:text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-400 dark:to-primary-600 bg-clip-text text-transparent leading-tight group-hover:scale-105 transition-transform duration-300 ease-out">
          APEXSOFT TECHNOLOGY
        </h2>
        <p className="text-xs text-secondary-500 dark:text-secondary-400 font-medium hidden sm:block">
          IT Solutions Provider
        </p>
      </div>
    </div>
  );

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ease-out ${
      isScrolled 
        ? 'glass border-b border-primary-200/20 dark:border-primary-700/20 shadow-lg' 
        : 'bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-secondary-200/50 dark:border-secondary-700/50'
    }`}>
      <div className="container-custom">
        <div className="flex h-16 sm:h-18 md:h-20 items-center justify-between">
          <Link to="/" className="flex items-center group">
            <Logo />
          </Link>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden items-center gap-8 xl:flex absolute left-1/2 transform -translate-x-1/2">
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'nav-link-active' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/services" 
              className={`nav-link ${isActive('/services') ? 'nav-link-active' : ''}`}
            >
              Services
            </Link>
            <Link 
              to="/about" 
              className={`nav-link ${isActive('/about') ? 'nav-link-active' : ''}`}
            >
              About Us
            </Link>
            <Link 
              to="/portfolio" 
              className={`nav-link ${isActive('/portfolio') ? 'nav-link-active' : ''}`}
            >
              Portfolio
            </Link>
            <Link 
              to="/careers" 
              className={`nav-link ${isActive('/careers') ? 'nav-link-active' : ''}`}
            >
              Careers
            </Link>
            <Link 
              to="/contact" 
              className={`nav-link ${isActive('/contact') ? 'nav-link-active' : ''}`}
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 sm:p-3 hover:bg-secondary-100 dark:hover:bg-secondary-800 rounded-lg sm:rounded-xl transition-all duration-200 ease-out hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <span className="material-symbols-outlined text-yellow-500 text-lg sm:text-xl">light_mode</span>
              ) : (
                <span className="material-symbols-outlined text-secondary-700 dark:text-secondary-300 text-lg sm:text-xl">dark_mode</span>
              )}
            </button>

            {/* Mobile Menu Button - Shows on all mobile/tablet devices */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden p-2 sm:p-3 rounded-lg sm:rounded-xl bg-secondary-100 dark:bg-secondary-800 hover:bg-secondary-200 dark:hover:bg-secondary-700 transition-all duration-200 ease-out hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              aria-label="Toggle menu"
            >
              <span className="material-symbols-outlined text-lg sm:text-xl">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`xl:hidden overflow-hidden transition-all duration-300 ease-out ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 sm:py-6 border-t border-secondary-200/50 dark:border-secondary-700/50">
            <nav className="flex flex-col gap-1 sm:gap-2">
              <Link 
                to="/" 
                className={`nav-link py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg text-base ${isActive('/') ? 'nav-link-active bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-secondary-100 dark:hover:bg-secondary-800'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/services" 
                className={`nav-link py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg text-base ${isActive('/services') ? 'nav-link-active bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-secondary-100 dark:hover:bg-secondary-800'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <Link 
                to="/about" 
                className={`nav-link py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg text-base ${isActive('/about') ? 'nav-link-active bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-secondary-100 dark:hover:bg-secondary-800'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link 
                to="/portfolio" 
                className={`nav-link py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg text-base ${isActive('/portfolio') ? 'nav-link-active bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-secondary-100 dark:hover:bg-secondary-800'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Portfolio
              </Link>
              <Link 
                to="/careers" 
                className={`nav-link py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg text-base ${isActive('/careers') ? 'nav-link-active bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-secondary-100 dark:hover:bg-secondary-800'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Careers
              </Link>
              <Link 
                to="/contact" 
                className={`nav-link py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg text-base ${isActive('/contact') ? 'nav-link-active bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-secondary-100 dark:hover:bg-secondary-800'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
