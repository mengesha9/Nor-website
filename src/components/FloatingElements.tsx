'use client';

import React from 'react';

const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating circles */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-gradient-to-r from-primary-400 to-accent-500 rounded-full opacity-20 floating-element animate-float-1" />
      <div className="absolute top-40 right-20 w-6 h-6 bg-gradient-to-r from-accent-600 to-primary-500 rounded-full opacity-15 floating-element animate-float-2" />
      <div className="absolute top-80 left-1/4 w-3 h-3 bg-gradient-to-r from-primary-300 to-accent-400 rounded-full opacity-25 floating-element animate-float-3" />
      
      {/* Floating squares */}
      <div className="absolute top-60 right-1/3 w-5 h-5 bg-gradient-to-r from-accent-500 to-primary-600 rotate-45 opacity-20 floating-element animate-float-4" />
      <div className="absolute top-32 left-1/3 w-4 h-4 bg-gradient-to-r from-primary-500 to-accent-600 rotate-45 opacity-15 floating-element animate-float-5" />
      
      {/* Floating triangles */}
      <div className="absolute top-96 right-10 w-0 h-0 border-l-[8px] border-l-transparent border-b-[14px] border-b-primary-400 border-r-[8px] border-r-transparent opacity-20 floating-element animate-float-6" />
      <div className="absolute top-48 left-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-b-[10px] border-b-accent-500 border-r-[6px] border-r-transparent opacity-25 floating-element animate-float-7" />
      
      {/* Larger background elements */}
      <div className="absolute top-1/4 right-0 w-32 h-32 bg-gradient-to-br from-primary-100 to-transparent rounded-full opacity-10 floating-element animate-float-slow" />
      <div className="absolute bottom-1/4 left-0 w-24 h-24 bg-gradient-to-tr from-accent-100 to-transparent rounded-full opacity-10 floating-element animate-float-medium" />
      
      {/* Geometric shapes */}
      <div className="absolute top-1/3 left-1/4 w-16 h-16 border-2 border-primary-300 opacity-10 rotate-45 floating-element animate-float-fast" />
      <div className="absolute bottom-1/3 right-1/4 w-12 h-12 border-2 border-accent-400 opacity-10 -rotate-45 floating-element animate-float-medium" />
    </div>
  );
};

export default FloatingElements; 