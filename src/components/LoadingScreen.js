import React from 'react';

const LoadingScreen = ({ message = "Loading ApexSoft...", showRedirectMessage = false }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 transition-all duration-300">
      <div className="text-center max-w-md mx-auto px-6">
        {/* Logo/Brand */}
        <div className="mb-8">
          <div className="mx-auto w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 256 256">
              <path d="M158.9,89.16l-32-18-32,18L26.3,121.84,128,183.33l101.7-61.49ZM128,34,32.23,92.4,128,150.8,223.77,92.4ZM232,104.75v50.5a8,8,0,0,1-4.37,7.26l-96,54.86a7.9,7.9,0,0,1-7.26,0l-96-54.86A8,8,0,0,1,24,155.25v-50.5a8,8,0,0,1,4.37-7.26L52,83.17V144a8,8,0,0,0,16,0V100.8l52.37,29.93a8,8,0,0,0,7.26,0L180,100.8V144a8,8,0,0,0,16,0V83.17l23.63,14.32A8,8,0,0,1,232,104.75Z"></path>
            </svg>
          </div>
          <h2 className="text-xl font-bold text-primary-800 dark:text-primary-200">
            ApexSoft Technology
          </h2>
        </div>

        {/* Loading Animation */}
        <div className="mb-6">
          {showRedirectMessage ? (
            <div className="animate-pulse">
              <div className="h-3 bg-primary-200 dark:bg-primary-700 rounded-full w-48 mx-auto mb-3"></div>
              <div className="h-3 bg-primary-200 dark:bg-primary-700 rounded-full w-32 mx-auto"></div>
            </div>
          ) : (
            <div className="relative">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-200 dark:border-primary-700 border-t-primary-600 dark:border-t-primary-400 mx-auto"></div>
              <div className="absolute inset-0 rounded-full h-12 w-12 border-4 border-transparent border-t-primary-400 animate-ping mx-auto opacity-20"></div>
            </div>
          )}
        </div>

        {/* Message */}
        <p className="text-primary-700 dark:text-primary-300 font-medium text-lg mb-2">
          {message}
        </p>

        {showRedirectMessage && (
          <p className="text-primary-600 dark:text-primary-400 text-sm opacity-75">
            You will be redirected to the login page shortly...
          </p>
        )}

        {/* Progress Dots */}
        <div className="flex justify-center space-x-2 mt-6">
          <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
