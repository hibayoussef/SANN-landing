import React, { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide, SwiperRef } from "swiper/react";
import { Autoplay, Parallax } from "swiper/modules";
import "swiper/css";
import "swiper/css/parallax";

interface Partner {
  id: number;
  title: string;
  description: string;
  image: string;
}

const PartnersOfSuccess: React.FC = () => {
  const swiperRef1 = useRef<SwiperRef>(null);
  const swiperRef2 = useRef<SwiperRef>(null);
  const [isScrolling, setIsScrolling] = useState(false);

  const partners: Partner[] = [
    {
      id: 1,
      title: "Discover & Define",
      description: "In this initial phase, we engage closely with our clients to understand their unique needs, challenges.",
      image: "/images/shape/7b513278-895a-432d-bc0d-e638ba4f7856.jpg"
    },
    {
      id: 2,
      title: "Design & Develop",
      description: "Leveraging our expertise and creativity, we design innovative solutions tailored to meet the specific requirements identified in the discovery phase.",
      image: "/images/shape/833e2f4c-659b-4fa1-83f0-2343a76eb4a2.jpg"
    },
    {
      id: 3,
      title: "Deploy & Support",
      description: "With the software solution developed and tested rigorously, we move to the deployment phase, ensuring a seamless transition to production environments.",
      image: "/images/shape/team-img2.jpg"
    },
    {
      id: 4,
      title: "Client Success",
      description: "Our proven track record of client satisfaction across diverse industries.",
      image: "/images/shape/team-img1.jpg"
    },
    {
      id: 5,
      title: "Industry Leaders",
      description: "Partnering with top companies in various sectors to deliver exceptional results.",
      image: "/images/shape/home-bg.jpg"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      setTimeout(() => {
        setIsScrolling(false);
      }, 1500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (swiperRef1.current?.swiper && swiperRef2.current?.swiper) {
      if (isScrolling) {
        swiperRef1.current.swiper.autoplay.start();
        swiperRef2.current.swiper.autoplay.start();
      } else {
        swiperRef1.current.swiper.autoplay.stop();
        swiperRef2.current.swiper.autoplay.stop();
      }
    }
  }, [isScrolling]);

  return (
    <div className="w-full relative bg-gradient-to-br from-blue-50 via-blue-50 to-blue-50 overflow-hidden pt-24 pb-16 ">

      <div className="absolute top-0 left-0 w-full z-20">
        <svg
          viewBox="0 0 1440 180"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-24 md:h-32 lg:h-40"
        >
          <path
            d="M0,0L60,20C120,40,240,80,360,80C480,80,600,40,720,50C840,60,960,120,1080,120C1200,120,1320,60,1380,30L1440,0L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
            fill="#ffffff"
            fillOpacity="1"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10 ">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 font-caveat mb-4">PARTNERS OF SUCCESS</h2>
          <h1 className="text-4xl md:text-5xl font-bold font-caveat text-blue-600">
            Our expanding client list comes from a wide range of industries
          </h1>
        </div>

       
        <div className="photo-partners mb-8">
          <div className="container-photo transform rotate-1">
            <Swiper
              slidesPerView={3.2}
              ref={swiperRef1}
              modules={[Autoplay, Parallax]}
              autoplay={{ reverseDirection: true, delay: 0, disableOnInteraction: false }}
              speed={5000}
              loop={true}
              parallax={true}
              spaceBetween={30}
              className="w-full"
            >
              {partners.map((partner) => (
                <SwiperSlide key={`swiper1-${partner.id}`}>
                  <div className="transform -rotate-1 h-48">
                    <img
                      src={partner.image}
                      alt={partner.title}
                      className="w-full h-full object-cover rounded-lg shadow-md"
                      data-swiper-parallax-scale="0.8"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

    
        <div className="photo-partners">
          <div className="container-photo transform -rotate-1">
            <Swiper
              slidesPerView={3.2}
              ref={swiperRef2}
              modules={[Autoplay, Parallax]}
              autoplay={{ reverseDirection: false, delay: 0, disableOnInteraction: false }}
              speed={5000}
              loop={true}
              parallax={true}
              spaceBetween={30}
              className="w-full"
            >
              {partners.map((partner) => (
                <SwiperSlide key={`swiper2-${partner.id}`}>
                  <div className="transform rotate-1 h-48">
                    <img
                      src={partner.image}
                      alt={partner.title}
                      className="w-full h-full object-cover rounded-lg shadow-md"
                      data-swiper-parallax-scale="0.8"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnersOfSuccess;