'use client';

import React from 'react';

const Banner = () => {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 py-24 sm:py-32 flex flex-col-reverse md:flex-row items-center md:justify-between">
        
        <div className="text-center md:text-left space-y-6 md:space-y-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Discover Amazing Products
          </h1>
          <p className="text-lg sm:text-xl text-gray-100 max-w-md mx-auto md:mx-0">
            Explore a wide range of products and find the perfect fit for your needs. Fast delivery and top quality guaranteed!
          </p>
          
        </div>

        <div className="w-full md:w-1/2 mb-8 md:mb-0 flex justify-center">
          <div className="bg-white bg-opacity-20 rounded-full w-64 h-64 sm:w-80 sm:h-80 animate-pulse"></div>
        </div>

      </div>
    </section>
  );
};

export default Banner;
