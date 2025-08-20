
import "swiper/css";
import "swiper/css/pagination";
import SwiperWithText from "@/components/SwiperWithText/SwiperWithText";
import img1 from "../../../../../public/images/shape/9430653c-1822-4080-b323-4e1d291ed543.jpg"
import img2 from "../../../../../public/images/shape/Comprehensive Review of the Yellow Brick Formula….jpg"
import img3 from "../../../../../public/images/shape/7b513278-895a-432d-bc0d-e638ba4f7856.jpg"


export default function Hero() {
  type SlideItem = {
    id: number;
    image: any;
    title: string;
    subtitle: string;
    description: string;
    location: string;
    buttonText: string;
  };

  type FloatingImage = {
    id: number;
    image: any;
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

  const slides: SlideItem[] = [
    {
      id: 1,
      title: "How to create a unique ",
      subtitle: "",
      description: "out with a unique love to live.",
      location: "Houston",
      image: img1,
      buttonText: "Join Now",
    },
    {
      id: 2,
      title: "Another beautifu",
      subtitle: "waiting to be told",
      description: "with passion and.",
      location: "New York",
      image: img2,
      buttonText: "Join Now",
    },
    {
      id: 3,
      title: "Creative minds",
      subtitle: "working together to build",
      description: "something extraordinary.",
      location: "London",
      image: img3,
      buttonText: "Join Now",
    }
  ];

  const floatingImages: FloatingImage[] = [
    {
      id: 1,
      image: img1, // Replace with your floating image
      position: { top: '20%', left: '10%' },
      animation: { type: 'heartbeat', duration: '3s', delay: '0s' },
      size: '80px'
    },
    {
      id: 2,
      image: img2, // Replace with your floating image
      position: { top: '10%', right: '15%' },
      animation: { type: 'swing', duration: '4s', delay: '0.5s' },
      size: '100px'
    },
    {
      id: 3,
      image: img3, // Replace with your floating image
      position: { bottom: '15%', left: '20%' },
      animation: { type: 'heartbeat', duration: '3.5s', delay: '0.2s' },
      size: '70px'
    },
    {
      id: 4,
      image: img1, // Replace with your floating image
      position: { bottom: '25%', right: '10%' },
      animation: { type: 'swing', duration: '5s', delay: '0.7s' },
      size: '90px'
    }
  ];

  return (
    <div className="w-full relative bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 overflow-hidden">
      {/* Full SVG Background */}
      <div className="absolute inset-0 w-full h-full opacity-50 z-0">
        <svg
          viewBox="0 0 1440 800"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0,320L60,293.3C120,267,240,213,360,186.7C480,160,600,160,720,181.3C840,203,960,245,1080,250.7C1200,256,1320,224,1380,208L1440,192L1440,800L1380,800C1320,800,1200,800,1080,800C960,800,840,800,720,800C600,800,480,800,360,800C240,800,120,800,60,800L0,800Z"
            fill="#eff6ff"
            fillOpacity="0.9"
          />
          <path
            d="M0,480L60,453.3C120,427,240,373,360,341.3C480,309,600,299,720,309.3C840,320,960,352,1080,352C1200,352,1320,320,1380,304L1440,288L1440,800L1380,800C1320,800,1200,800,1080,800C960,800,840,800,720,800C600,800,480,800,360,800C240,800,120,800,60,800L0,800Z"
            fill="#eff6ff"
            fillOpacity="0.5"
          />
          <path
            d="M0,640L60,618.7C120,597,240,555,360,533.3C480,512,600,512,720,522.7C840,533,960,555,1080,554.7C1200,555,1320,533,1380,522.7L1440,512L1440,800L1380,800C1320,800,1200,800,1080,800C960,800,840,800,720,800C600,800,480,800,360,800C240,800,120,800,60,800L0,800Z"
            fill="#eff6ff"
            fillOpacity="0.4"
          />
        </svg>
      </div>

      {/* Swiper Component with floating images */}
      <div className="relative z-10">
        <SwiperWithText slides={slides} floatingImages={floatingImages} />
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full z-20">
        <svg
          viewBox="0 0 1440 180"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-24 md:h-32 lg:h-40"
        >
          <path
            d="M0,100L60,120C120,140,240,180,360,180C480,180,600,140,720,130C840,120,960,140,1080,150C1200,160,1320,160,1380,160L1440,160L1440,800L1380,800C1320,800,1200,800,1080,800C960,800,840,800,720,800C600,800,480,800,360,800C240,800,120,800,60,800L0,800Z"
            fill="#eff6ff"
            fillOpacity="1"
          />
        </svg>
      </div>
    </div>
  );
}