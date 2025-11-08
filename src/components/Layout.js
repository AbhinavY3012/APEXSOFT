import React from 'react';
import Header from './Header';
import Footer from './Footer';
import PageTransition from './PageTransition';
import FloatingActionButton from './FloatingActionButton';
import Chatbot from './Chatbot';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <PageTransition>
          {children}
        </PageTransition>
      </main>
      <Footer />
      <FloatingActionButton />
      <Chatbot />
    </div>
  );
};

export default Layout;
