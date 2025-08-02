"use client";

import Link from 'next/link';
import { useState } from 'react';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 backdrop-blur-lg border-b border-gray-700/50 sticky top-0 z-50">
      <div className="container px-14 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl shadow-lg overflow-hidden">
                <img
                  src="/logoparto.png"
                  alt="Logo"
                  className="w-full h-full object-cover"
                />
              </div>

            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Parto.Id
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/home" className="text-gray-300 hover:text-white transition-all duration-300 relative group">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>

            <div className="relative group">
              <button
                className="text-gray-300 hover:text-white transition-all duration-300 flex items-center space-x-1"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >

              </button>

              {isDropdownOpen && (
                <div
                  className="absolute top-8 left-0 bg-gray-800/95 backdrop-blur-md border border-gray-700/50 rounded-lg shadow-xl py-2 w-48 z-50"
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <a href="#" className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-700/50 transition-colors duration-200">
                    Web Development
                  </a>
                  <a href="#" className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-700/50 transition-colors duration-200">
                    UI/UX Design
                  </a>
                  <a href="#" className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-700/50 transition-colors duration-200">
                    Consulting
                  </a>
                </div>
              )}
            </div>
            <Link href="/riwayatabsen" className="text-gray-300 hover:text-white transition-all duration-300 relative group">
              Riwayat Absen
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>



            <a href="#" className="text-gray-300 hover:text-white transition-all duration-300 relative group">
              Portfolio
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
            </a>

            <a href="#" className="text-gray-300 hover:text-white transition-all duration-300 relative group">
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>


        </div>

      </div>
    </nav>
  );
}

export default Navbar;