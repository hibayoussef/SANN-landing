import React, { useState } from "react";
import logo from "../../../public/images/logo/SB.svg";
import { FaEnvelope, FaPhoneAlt, FaFacebookF, FaLinkedinIn, FaInstagram, FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="w-full bg-gradient-to-br rounded-md from-blue-50 via-blue-100 to-blue-200">
    
      <div className="w-full border-b border-b-blue-50  bg-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 ">
          <div className="flex flex-col md:flex-row  justify-between items-center py-2 text-blue-900 space-y-2 md:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <a href="mailto:info@sanntech.net" className="flex items-center space-x-2 hover:text-blue-700 transition-colors text-xs sm:text-sm">
                <FaEnvelope className="text-blue-900" />
                <span>info@sanntech.net</span>
              </a>
              <a href="tel:5454545444545454545" className="flex items-center space-x-2 hover:text-blue-700 transition-colors text-xs sm:text-sm">
                <FaPhoneAlt className="text-blue-900" />
                <span>+545 4545 4445 </span>
              </a>
            </div>
            
            <div className="flex items-center">
              <ul className="flex space-x-3">
                <li>
                  <a href="#" className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-blue-50 hover:bg-blue-200 transition-colors">
                    <FaFacebookF className="text-blue-900 text-xs" />
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-blue-50 hover:bg-blue-200 transition-colors">
                    <FaLinkedinIn className="text-blue-900 text-xs" />
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-blue-50 hover:bg-blue-200 transition-colors">
                    <FaInstagram className="text-blue-900 text-xs" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

    
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <img
              src={logo}
              alt="Logo"
              className="h-10 w-auto md:h-14 lg:h-16 md:scale-150"
            />
          </div>

         
          <div className="hidden md:flex md:items-center md:space-x-4 lg:space-x-8">
            <nav>
              <ul className="flex space-x-4 lg:space-x-6">
                <li>
                  <a href="#" className="text-blue-900 hover:text-blue-700 font-medium transition-colors text-sm lg:text-base">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="text-blue-900 hover:text-blue-700 font-medium transition-colors text-sm lg:text-base">
                    About us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-blue-900 hover:text-blue-700 font-medium transition-colors text-sm lg:text-base">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="text-blue-900 hover:text-blue-700 font-medium transition-colors text-sm lg:text-base">
                    Our news
                  </a>
                </li>
                <li>
                  <a href="#" className="text-blue-900 hover:text-blue-700 font-medium transition-colors text-sm lg:text-base">
                    Contact us
                  </a>
                </li>
              </ul>
            </nav>
            <button className="bg-blue-900 hover:bg-blue-800 text-white font-medium py-1.5 px-4 lg:py-2 lg:px-6  rounded-full transition-all duration-200 shadow-md hover:shadow-lg text-sm lg:text-base">
              Download
            </button>
          </div>

         
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-blue-900 hover:text-blue-700 focus:outline-none"
            >
              {isMenuOpen ? (
                <FaTimes className="h-6 w-6" />
              ) : (
                <FaBars className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>


        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <nav>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="block text-blue-900 hover:text-blue-700 font-medium py-2 text-sm">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="block text-blue-900 hover:text-blue-700 font-medium py-2 text-sm">
                    About us
                  </a>
                </li>
                <li>
                  <a href="#" className="block text-blue-900 hover:text-blue-700 font-medium py-2 text-sm">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="block text-blue-900 hover:text-blue-700 font-medium py-2 text-sm">
                    Our news
                  </a>
                </li>
                <li>
                  <a href="#" className="block text-blue-900 hover:text-blue-700 font-medium py-2 text-sm">
                    Contact us
                  </a>
                </li>
                <li>
                  <button className="w-full bg-blue-900 hover:bg-blue-800 text-white font-medium py-2 px-6 rounded-full transition-all duration-200 shadow-md hover:shadow-lg text-sm">
                    Download
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}