import React from 'react';
import Navbar from './Navbar';
import Chatbot from '../chatbot/Chatbot';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 transition-colors duration-300 relative">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        {children}
      </main>
      <Chatbot />
    </div>
  );
};

export default Layout;
