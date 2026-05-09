import React from 'react';

const Footer = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 mt-20 mx-auto border-t border-gray-200/30 text-center px-4 sm:px-10 md:px-14 lg:px-28 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm">
      <p className="flex-1 text-center text-sm text-gray-100 font-medium">
        Made with ❤️ by Rohit
      </p>
      
      <div className="h-8 w-px bg-gray-200/30 hidden sm:block"></div>
      
      <p className="flex-1 text-center text-lg text-gray-100 max-sm:text-sm font-light italic">
        Make your imagination true
      </p>
    </div>
  );
};

export default Footer;