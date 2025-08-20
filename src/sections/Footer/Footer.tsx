import React from "react";
import { 
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, 
  FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram,
  FaArrowRight
} from "react-icons/fa";
import img from "../../../public/images/shape/9430653c-1822-4080-b323-4e1d291ed543.jpg"
const Footer: React.FC = () => {
  return (
    <footer className="relative w-full  overflow-hidden">
      {/* Citrus Background with Dual Wave Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Citrus Background */}
  
  
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
        
        {/* Top Wave */}
        {/* <div className="absolute top-0 w-full overflow-hidden">
          <svg 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none" 
            className="w-full h-20 text-gray-900"
          >
            <path 
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
              fill="currentColor"
            ></path>
          </svg>
        </div> */}
        
        {/* Bottom Wave */}
        {/* <div className="absolute bottom-0 left-0 w-full">
          <svg
            viewBox="0 0 1440 180"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full h-32 md:h-40 lg:h-48 rotate-180"
          >
            <path
              d="M0,0L60,20C120,40,240,80,360,80C480,80,600,40,720,50C840,60,960,120,1080,120C1200,120,1320,60,1380,30L1440,0L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
              fill="#1e3a8a"
              fillOpacity="0.9"
            />
          </svg>
        </div> */}
      </div>

      {/* Full-width Contact Section with Image Background */}
      <div className="relative z-10 py-16">
        <div className="absolute inset-0 z-0">
  <div 
  className="w-full h-full bg-cover bg-center opacity-50"
  style={{ backgroundImage: "url('/images/shape/home-bg.jpg')" }}
></div>
<div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/20"></div>
        
        </div>

        
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6 text-white">Start Your Business Journey</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            It's like having access to a team of experienced professionals creating powerful solutions for you in one click.
          </p>
          <button className="group flex items-center justify-center mx-auto bg-white text-blue-600 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl">
            Contact Us Now
            <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 bg-gray-900/90 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
            {/* Company Info */}
            <div>
              <div className="w-40 h-40 bg-white/10 rounded-xl mb-6 flex items-center justify-center backdrop-blur border border-white/10">
                {/* Replace with your logo */}
                <span className="text-white font-bold text-2xl">SANN</span>
              </div>
              <p className="text-gray-300 mb-6 italic">
                "Delivering cutting-edge software solutions, we specialize in custom development for web and mobile platforms."
              </p>
              <div className="flex space-x-4">
                {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, index) => (
                  <a 
                    key={index} 
                    href="#" 
                    className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full text-white hover:bg-blue-600 transition-colors"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Working Hours */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-white flex items-center">
                <FaClock className="mr-3 text-blue-400" /> Working Hours
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between items-center pb-4 border-b border-gray-700">
                  <span className="text-gray-300">Mon - Sat</span>
                  <span className="font-medium text-gray-300">10:00 - 19:00</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-gray-300">Sunday</span>
                  <span className="font-medium text-red-300">Closed</span>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-white">Contact Us</h3>
              <ul className="space-y-5">
                <li className="flex">
                  <FaMapMarkerAlt className="mt-1 mr-4 flex-shrink-0 text-blue-400" />
                  <span className="text-gray-300">
                    UAE Enterprise Building, entrance 206,<br />
                    office 15, Airport Road,<br />
                    Al Garhoud, Dubai, UAE
                  </span>
                </li>
                <li className="flex items-center">
                  <FaPhone className="mr-4 text-blue-400" />
                  <a href="tel:+971566353030" className="text-gray-300 hover:text-white transition-colors">
                    +971 566 353 030
                  </a>
                </li>
                <li className="flex items-center">
                  <FaEnvelope className="mr-4 text-blue-400" />
                  <a href="mailto:info@sanntech.net" className="text-gray-300 hover:text-white transition-colors">
                    info@sanntech.net
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-white">Stay Updated</h3>
              <p className="text-gray-300 mb-4">
                Subscribe to our newsletter for the latest updates.
              </p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="flex-grow bg-gray-800 text-white px-4 py-3 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-r-lg transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              Ⓒ Copyright SANN Information Technology L.L.C 2025. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;