import React, { useState } from "react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  isOpen: boolean;
}

const Questions: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([
    {
      id: 1,
      question: "What is online accounting software?",
      answer: "Online accounting software is sometimes called 'cloud-based software'. It allows users to create, store and send invoices from any device. You don't need anything saved on your computer, and there are no disks to load. Simply log in on a web browser and jump right into your SANN ERP online account. Your personal data and settings are right there, stored safely in 'the cloud'.",
      isOpen: true
    },
    {
      id: 2,
      question: "Is there a trial period and how do I sign up?",
      answer: "Yes, we offer a 30-day free trial for all new users. You can sign up by visiting our website and clicking on the 'Start Free Trial' button. No credit card is required for the trial period.",
      isOpen: false
    },
    {
      id: 3,
      question: "Do I need to Download SANN ERP Accounting Software?",
      answer: "No, SANN ERP is a cloud-based solution that runs entirely in your web browser. There's no need to download or install any software on your computer.",
      isOpen: false
    },
    {
      id: 4,
      question: "Can my accountant access my account?",
      answer: "Yes, you can invite your accountant or other team members to access your account with specific permissions that you control.",
      isOpen: false
    },
    {
      id: 5,
      question: "Can I access SANN ERP Online offline?",
      answer: "While SANN ERP primarily requires an internet connection, some features are available offline with data syncing once you're back online.",
      isOpen: false
    },
    {
      id: 6,
      question: "Can I access SANN ERP accounting software on my mobile phone or tablet?",
      answer: "Yes, SANN ERP is fully responsive and works on all devices including smartphones and tablets. We also offer dedicated mobile apps for iOS and Android.",
      isOpen: false
    },
    {
      id: 7,
      question: "Is my data is secure?",
      answer: "Absolutely. We use bank-level encryption and regular backups to ensure your data is always safe and secure.",
      isOpen: false
    }
  ]);

  const toggleFAQ = (id: number) => {
    setFaqs(faqs.map(faq => ({
      ...faq,
      isOpen: faq.id === id ? !faq.isOpen : false
    })));
  };

  return (
    <div className="w-full relative overflow-hidden pt-32 pb-24 ">
      <div className="absolute top-0 left-0 w-full z-20">
        <svg
          viewBox="0 0 1440 180"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-32 md:h-40 lg:h-48"
        >
          <path
            d="M0,0L60,20C120,40,240,80,360,80C480,80,600,40,720,50C840,60,960,120,1080,120C1200,120,1320,60,1380,30L1440,0L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
            fill="#eff6ff"
            fillOpacity="1"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-blue-800 font-caveat mb-4 tracking-wide">
            Frequently Asked Questions
          </h2>
          <h1 className="text-5xl md:text-6xl font-homemade-apple text-blue-600 transform hover:scale-105 transition-transform duration-300">
            General Questions
          </h1>
          <div className="w-24 h-1 bg-blue-400 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="max-w-fit  mx-auto">
          {faqs.map((faq) => (
            <div 
              key={faq.id}
              className={`mb-6 bg-white  rounded-full shadow-lg overflow-hidden transition-all duration-500 ease-in-out ${
                faq.isOpen 
                  ? "ring-4 ring-blue-300 transform hover:scale-[1.01]" 
                  : "hover:shadow-xl"
              }`}
            >
              <button
                className="w-full px-8 py-6 text-left focus:outline-none group"
                onClick={() => toggleFAQ(faq.id)}
              >
                <div className="flex justify-between items-center">
                  <h3 className={`text-xl md:text-2xl font-medium transition-colors duration-300 ${
                    faq.isOpen 
                      ? "text-blue-light-700 font-bold" 
                      : "text-gray-800 group-hover:text-blue-light-600"
                  }`}>
                    {faq.question}
                  </h3>
                  <div className={`ml-4 p-2 rounded-full transition-all duration-300 ${
                    faq.isOpen 
                      ? "bg-blue-100 text-blue-light-700 rotate-180" 
                      : "bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-light-600"
                  }`}>
                    <svg
                      className={`w-6 h-6 transform transition-transform duration-300`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </button>
              <div
                className={`px-8 pb-6 pt-0 transition-all duration-500 ease-in-out ${
                  faq.isOpen 
                    ? "opacity-100 max-h-96 translate-y-0" 
                    : "opacity-0 max-h-0 -translate-y-4 overflow-hidden"
                }`}
              >
                <p className="text-gray-700 text-lg leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full ">
        <svg
          viewBox="0 0 1440 180"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-32 md:h-40 lg:h-48 rotate-180"
        >
          <path
            d="M0,0L60,20C120,40,240,80,360,80C480,80,600,40,720,50C840,60,960,120,1080,120C1200,120,1320,60,1380,30L1440,0L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
            fill="#eff6ff"
            fillOpacity="1"
          />
        </svg>
      </div>
    </div>
  );
};

export default Questions;