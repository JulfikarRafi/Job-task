'use client';

import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h2 className="text-xl font-bold">Beast Product</h2>
          <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Beast Product. All rights reserved.</p>
        </div>

        <div className="flex flex-wrap justify-center md:justify-end space-x-6">
          <Link href="/" className="hover:text-blue-400">
            Home
          </Link>
          <Link href="/products" className="hover:text-blue-400">
            Products
          </Link>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
