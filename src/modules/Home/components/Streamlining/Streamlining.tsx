import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { FaDatabase, FaGlobe, FaLock, FaSearch, FaServer, FaSun } from "react-icons/fa";

const services = [
  {
    title: "WEB for the Group",
    description: "Comprehensive web solutions for your business group",
    icon: <FaGlobe className="text-4xl mb-4 text-blue-500" />
  },
  {
    title: "Browser & Password",
    description: "Secure browsing and password management systems",
    icon: <FaLock className="text-4xl mb-4 text-green-500" />
  },
  {
    title: "Search Settings",
    description: "Customizable search solutions tailored to your needs",
    icon: <FaSearch className="text-4xl mb-4 text-purple-500" />
  },
  {
    title: "Cloud Services",
    description: "Scalable cloud infrastructure solutions",
    icon: <FaServer className="text-4xl mb-4 text-yellow-300" />
  },
  {
    title: "Data Management",
    description: "Efficient data storage and processing",
    icon: <FaDatabase className="text-4xl mb-4 text-red-500" />
  }
];

export default function Streamlining() {
  return (
    <div className="w-full relative bg-gradient-to-br from-blue-50 via-blue-50 to-blue-50 min-h-[80vh] flex items-center py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

         
          <div className="flex flex-col">
            <div className="mb-5">
                
              <p className="text-4xl font-caveat text-blue-600 mb-8">
                Enterprise Resource Planning
              </p>
              <h1 className="text-xl font-bold text-blue-900 mb-6 leading-tight">
                <span className="text-blue-900">Streamlining Business Operations for Enhanced Efficiency</span>
              </h1>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-full transition-all duration-300 hover:shadow-xl">
                Discover More
              </button>
            </div>

            <div className="h-[200px] relative">
              <Swiper
                modules={[Autoplay, EffectFade]}
                effect="fade"
                loop={true}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                className="h-full w-full"
              >
                {services.slice(0, 2).map((service, index) => (
                  <SwiperSlide
                    key={index}
                    className="absolute inset-0 flex flex-col justify-center bg-white rounded-2xl p-8 overflow-hidden transition-all duration-500 hover:bg-blue-600 group"
                  >
                    <div className="text-blue-600 group-hover:text-white transition-colors duration-500 z-10">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-blue-900 group-hover:text-white mb-4 z-10 transition-colors duration-500">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 group-hover:text-blue-100 z-10 transition-colors duration-500">
                      {service.description}
                    </p>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
          
         
          <div className="flex flex-col gap-8">
            {[0, 1].map((_, colIndex) => (
              <div key={colIndex} className="h-[250px] relative">
                <Swiper
                  modules={[Autoplay, EffectFade]}
                  effect="fade"
                  loop={true}
                  autoplay={{ delay: 3000, disableOnInteraction: false }}
                  className="h-full w-full"
                >
                  {services.slice(2, 4).map((service, index) => (
                    <SwiperSlide
                      key={index}
                      className="absolute inset-0 flex flex-col justify-center bg-white rounded-2xl p-8 overflow-hidden transition-all duration-500 hover:bg-gradient-to-br hover:from-blue-400 hover:via-blue-500 hover:to-blue-600"
                    >
                      <div className="absolute inset-0 z-0">
                        <svg className="w-full h-full" preserveAspectRatio="none">
                          <path
                            d="M0,50 C150,150 350,0 500,100 L500,0 L0,0 Z"
                            fill="rgba(255,255,255,0.1)"
                            className="animate-wave"
                          />
                        </svg>
                        <div className="absolute top-10 left-10 w-6 h-6 rounded-full bg-white opacity-20 animate-ping"></div>
                        <div className="absolute bottom-20 right-16 w-10 h-10 rounded-full bg-white opacity-10 animate-ping"></div>
                      </div>
                      <div className="z-10 relative">
                        {service.icon}
                        <h3 className="text-2xl font-bold text-blue-900 mb-4">
                          {service.title}
                        </h3>
                        <p className="text-gray-600">{service.description}</p>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            ))}
          </div>

        
          <div className="flex flex-col gap-8">
            {[0, 1].map((_, colIndex) => (
              <div key={colIndex} className="h-[250px] relative">
                <Swiper
                  modules={[Autoplay, EffectFade]}
                  effect="fade"
                  loop={true}
                  autoplay={{ delay: 3000, disableOnInteraction: false }}
                  className="h-full w-full"
                >
                  {services.slice(3, 5).map((service, index) => (
                    <SwiperSlide
                      key={index}
                      className="absolute inset-0 flex flex-col justify-center bg-white rounded-2xl p-8 overflow-hidden transition-all duration-500 hover:bg-gradient-to-br hover:from-blue-400 hover:via-blue-500 hover:to-blue-600"
                    >
                      <div className="absolute inset-0 z-0">
                        <svg className="w-full h-full" preserveAspectRatio="none">
                          <path
                            d="M0,50 C150,150 350,0 500,100 L500,0 L0,0 Z"
                            fill="rgba(255,255,255,0.1)"
                            className="animate-wave"
                          />
                        </svg>
                        <div className="absolute top-10 left-10 w-6 h-6 rounded-full bg-white opacity-20 animate-ping"></div>
                        <div className="absolute bottom-20 right-16 w-10 h-10 rounded-full bg-white opacity-10 animate-ping"></div>
                      </div>
                      <div className="z-10 relative">
                        {service.icon}
                        <h3 className="text-2xl font-bold text-blue-900 mb-4">
                          {service.title}
                        </h3>
                        <p className="text-gray-600">{service.description}</p>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}