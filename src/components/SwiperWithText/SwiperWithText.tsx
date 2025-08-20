import React, { useState } from 'react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { FaSun } from 'react-icons/fa';

type SlideItem = {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  location: string;
  buttonText: string;
};

type FloatingImage = {
  id: number;
  image: string;
  position: {
    top?: string;
    right?: string;
    bottom?: string;
    left?: string;
  };
  animation: {
    type: 'heartbeat' | 'swing';
    duration: string;
    delay: string;
  };
  size: string;
};

type SwiperWithTextProps = {
  slides: SlideItem[];
  floatingImages?: FloatingImage[];
};

const SwiperWithText: React.FC<SwiperWithTextProps> = ({ slides, floatingImages = [] }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number>(-1);
  const [transformStyle, setTransformStyle] = useState<React.CSSProperties>({});

  const handleMouseMove = (e: React.MouseEvent, index: number) => {
    if (hoveredIndex !== index) return;
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * 20; 
    const rotateY = ((x / rect.width) - 0.5) * -20;

    setTransformStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`,
    });
  };

  // Default floating images if none provided
  const defaultFloatingImages: FloatingImage[] = [
    {
      id: 1,
      image: slides[0].image, // Using first slide image as example
      position: { top: '20%', left: '5%' },
      animation: { type: 'heartbeat', duration: '3s', delay: '0s' },
      size: '80px'
    },
    {
      id: 2,
      image: slides[1].image, // Using second slide image as example
      position: { top: '10%', right: '5%' },
      animation: { type: 'swing', duration: '4s', delay: '0.5s' },
      size: '100px'
    },
    {
      id: 3,
      image: slides[2]?.image || slides[0].image, // Fallback to first image if no third slide
      position: { bottom: '20%', left: '10%' },
      animation: { type: 'heartbeat', duration: '3.5s', delay: '0.2s' },
      size: '70px'
    },
    {
      id: 4,
      image: slides[1].image,
      position: { bottom: '15%', right: '5%' },
      animation: { type: 'swing', duration: '5s', delay: '0.7s' },
      size: '90px'
    }
  ];

  const imagesToUse = floatingImages.length > 0 ? floatingImages : defaultFloatingImages;

  return (
    <div className="relative z-10 h-screen flex items-center justify-center px-4 rounded-3xl">
      {/* Floating animated images */}
      {imagesToUse.map((floatingImage) => (
        <div
          key={floatingImage.id}
          className={`absolute rounded-full overflow-hidden border-2 border-white shadow-lg ${
            floatingImage.animation.type === 'heartbeat' ? 'animate-heartbeat' : 'animate-swing'
          }`}
          style={{
            ...floatingImage.position,
            width: floatingImage.size,
            height: floatingImage.size,
            animationDuration: floatingImage.animation.duration,
            animationDelay: floatingImage.animation.delay,
            zIndex: 9999,
          }}
        >
          <img
            src={floatingImage.image}
            alt={`floating-${floatingImage.id}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={50}
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          el: '.custom-pagination', 
        }}
        loop={true}
        className="w-full max-w-6xl relative mySwiper z-20"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <div className="flex flex-col md:flex-row items-center gap-8 p-8 rounded-3xl relative shadow-inner bg-white    bg-opacity-90 backdrop-blur-2xl">
              <div
                className="w-full md:w-1/2 flex justify-center"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => {
                  setHoveredIndex(-1);
                  setTransformStyle({});
                }}
                onMouseMove={(e) => handleMouseMove(e, index)}
              >
                <div
                  className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white transition-transform duration-300"
                  style={hoveredIndex === index ? transformStyle : {
                    boxShadow: `
                      0 15px 35px rgba(0, 0, 0, 0.2),
                      0 5px 15px rgba(0, 0, 0, 0.1),
                      inset 0 -2px 5px rgba(0, 0, 0, 0.1),
                      inset 0 2px 5px rgba(255, 255, 255, 0.3)
                    `
                  }}
                >
                  <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.1)]"></div>
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full  h-full object-cover relative z-10"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-transparent to-white opacity-20 mix-blend-overlay"></div>
                </div>
              </div>
              
              <div className="w-full md:w-1/2 text-left p-6 space-y-6">
                <div>
                   <div className="flex items-center gap-2">
      <h1 className="text-3xl font-caveat md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 leading-tight">
        {slide.title}
      </h1>
      <FaSun className="text-yellow-400 mb-3 text-4xl animate-pulse" /> {/* الأيقونة الصفراء */}
    </div>
                  <h2 className="text-2xl   md:text-3xl lg:text-4xl font-semibold text-gray-700 mb-4">
                    {slide.subtitle}
                  </h2>
                  <p className="text-xl md:text-2xl text-gray-600 mb-6">
                    {slide.description}
                  </p>
                  <div className="text-lg md:text-xl font-medium text-blue-500">
                    {slide.location}
                  </div>
                </div>

                <button className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
                  {slide.buttonText}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SwiperWithText;