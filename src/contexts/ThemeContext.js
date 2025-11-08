import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Always default to dark theme for all devices
    // Only respect saved preference if user explicitly changed it to light
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      // User explicitly chose light mode, respect their choice
      document.documentElement.classList.remove('dark');
      return false;
    }
    
    // Default to dark theme for all other cases (no saved preference or saved as dark)
    document.documentElement.classList.add('dark');
    
    // Set default theme in localStorage if not already set
    if (!savedTheme) {
      localStorage.setItem('theme', 'dark');
    }
    
    return true;
  });

  useEffect(() => {
    // Update localStorage when theme changes
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    
    // Update document class with transition
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const value = {
    isDarkMode,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
