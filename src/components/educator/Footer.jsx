import React from 'react';
import { assets } from '../../assets/assets';

const Footer = () => {
  return (
    <footer className="mt-10 border-t border-gray-200 bg-white">
      <div className="flex flex-col md:flex-row items-start px-8 md:px-36 justify-between gap-10 py-10">
        
        {/* Left Section: Logo & Description */}
        <div className="flex flex-col md:items-start items-center w-full md:w-80">
          <img src={assets.logo} alt="Logo" className="w-32 mb-5" />
          <p className="text-sm text-gray-500 text-center md:text-left leading-relaxed">
            LMS is your ultimate destination for high-quality education. Learn from the best 
            instructors and master new skills to build your professional career.
          </p>
        </div>

        {/* Center Section: Navigation Links */}
        <div className="flex flex-col items-center md:items-start w-full md:w-40">
          <h2 className="font-semibold text-gray-900 mb-5">Company</h2>
          <ul className="text-sm text-gray-500 space-y-2 text-center md:text-left">
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Home</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">About us</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Contact us</li>
            <li className="hover:text-blue-600 cursor-pointer transition-colors">Privacy policy</li>
          </ul>
        </div>

        {/* Right Section: Newsletter Subscription */}
        <div className="flex flex-col items-center md:items-start w-full md:w-80">
          <h2 className="font-semibold text-gray-900 mb-5">Subscribe to our newsletter</h2>
          <p className="text-sm text-gray-500 mb-4 text-center md:text-left">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          <div className="flex items-center gap-2 w-full">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="border border-gray-300 rounded px-3 py-2 text-sm w-full outline-none focus:border-blue-500"
            />
            <button className="bg-blue-600 text-white px-5 py-2 rounded text-sm hover:bg-blue-700 transition-all font-medium">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Section */}
      <div className="py-4 border-t border-gray-200 text-center text-xs text-gray-400">
        Copyright 2026 © GreatStack. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;