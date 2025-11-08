import React from 'react';

const FloatingActionButton = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed bottom-24 right-6 z-40">
      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="group relative w-12 h-12 bg-secondary-800 dark:bg-secondary-600 hover:bg-secondary-900 dark:hover:bg-secondary-700 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 ease-smooth flex items-center justify-center"
        title="Scroll to top"
      >
        <span className="material-symbols-outlined text-xl">keyboard_arrow_up</span>
        <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-secondary-900 dark:bg-secondary-800 text-white px-3 py-1 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
          Back to Top
        </div>
      </button>
    </div>
  );
};

export default FloatingActionButton;
