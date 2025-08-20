
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function Steps() {
  const steps = [
    {
      id: 1,
      title: "Discover & Define",
      description: "In this initial phase, we engage closely with our clients to understand their unique needs, challenges.",
      image: "/images/shape/833e2f4c-659b-4fa1-83f0-2343a76eb4a2.jpg"
    },
    {
      id: 2,
      title: "Design & Develop",
      description: "Leveraging our expertise and creativity, we design innovative solutions tailored to meet the specific requirements identified in the discovery phase.",
      image: "/images/shape/7b513278-895a-432d-bc0d-e638ba4f7856.jpg"
    },
    {
      id: 3,
      title: "Deploy & Support",
      description: "With the software solution developed and tested rigorously, we move to the deployment phase, ensuring a seamless transition to production environments.",
      image: "/images/shape/case1-c4b2d799.png"
    }
  ];

  return (
    <div className="w-full relative bg-white pt-24 pb-16">
    
      <div className="absolute top-0 left-0 w-full z-20">
        <svg
          viewBox="0 0 1440 180"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-24 md:h-32 lg:h-40"
        >
          <path
            d="M0,0L60,20C120,40,240,80,360,80C480,80,600,40,720,50C840,60,960,120,1080,120C1200,120,1320,60,1380,30L1440,0L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
            fill="#eff6ff"
            fillOpacity="1"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 font-caveat mb-4">FOLLOWING WE STEPS</h2>
          <h1 className="text-4xl md:text-5xl font-bold font-caveat text-blue-600">How We Work</h1>
        </div>

        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            }
          }}
          className="pb-12"
        >
          {steps.map((step) => (
            <SwiperSlide key={step.id}>
              <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col border border-gray-100">
                <div className="relative h-60 bg-gray-100">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-center transition-opacity duration-500 hover:opacity-90"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                    {step.id}
                  </div>
                </div>
                <div className="p-6 flex-grow">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}