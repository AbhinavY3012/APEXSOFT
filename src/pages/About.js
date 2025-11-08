import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About = () => {
  const { scrollY } = useScrollAnimation();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-secondary-900 dark:to-secondary-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white">About APEXSOFT</h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We are a team of passionate innovators dedicated to building cutting-edge technology solutions that drive progress and create value for our clients.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 sm:py-24 bg-background-light dark:bg-background-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Mission & Vision</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Our mission is to empower businesses with transformative technology solutions, enabling them to achieve their full potential. We envision a future where technology is a catalyst for positive change, and we strive to be at the forefront of this evolution.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary text-2xl mt-1">rocket_launch</span>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100">Mission</h3>
                    <p className="text-gray-600 dark:text-gray-400">To deliver innovative and reliable software solutions that solve complex business challenges and drive growth.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary text-2xl mt-1">visibility</span>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100">Vision</h3>
                    <p className="text-gray-600 dark:text-gray-400">To be a globally recognized leader in technology, known for our commitment to excellence, innovation, and client success.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img 
                alt="Team collaborating in an office" 
                className="rounded-lg shadow-lg" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJGFtD3dkM6IXpJZg_YKlKUwIYmc5F6mIxydCPKRyAs1is3cj6K7spCEynm1oNrEydcRKdZEZgg-N4rGTg-UqrB_KaaNrnXVtMQIZ93Lm070PKrVu1raZt5kYgcBWVGf6nZTFfIJUVe_b1cf0U3dNBfqVYUzfNFx3MvmQLYHfpxAHenIg9qvwLUW4bMfG7n81yNtsq5M_rdKR8e8i4vF7Vg-ydGqrDfre1Tb9uHKhEF0Gj_hPdN6TueZSm0hYZywOfrj2t-cwXdbs"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Core Values</h2>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">The principles that guide our work and culture.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center p-6 hover:shadow-xl transition-shadow">
              <span className="material-symbols-outlined text-primary text-4xl mb-4">lightbulb</span>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Innovation</h3>
              <p className="text-gray-600 dark:text-gray-400">We constantly seek new and better ways to solve problems.</p>
            </div>
            <div className="card text-center p-6 hover:shadow-xl transition-shadow">
              <span className="material-symbols-outlined text-primary text-4xl mb-4">verified</span>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Integrity</h3>
              <p className="text-gray-600 dark:text-gray-400">We operate with honesty and transparency in all we do.</p>
            </div>
            <div className="card text-center p-6 hover:shadow-xl transition-shadow">
              <span className="material-symbols-outlined text-primary text-4xl mb-4">groups</span>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Collaboration</h3>
              <p className="text-gray-600 dark:text-gray-400">We believe in the power of teamwork to achieve great results.</p>
            </div>
            <div className="card text-center p-6 hover:shadow-xl transition-shadow">
              <span className="material-symbols-outlined text-primary text-4xl mb-4">sentiment_satisfied</span>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Customer Centricity</h3>
              <p className="text-gray-600 dark:text-gray-400">Our clients' success is our ultimate measure of success.</p>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default About;
