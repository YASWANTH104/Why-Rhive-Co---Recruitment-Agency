import React, { useState, useEffect, useRef } from 'react';
import ScrollAnimation from '../ScrollAnimation';

const carouselItems = [
  {
    image: 'https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/our-product/IntervuePlatform.webp',
    title: 'Rapid Feedback Cycle',
    description: 'Get detailed reports with actionable feedback within 120 minutes, enabling swift, effective hiring decisions.'
  },
  {
    image: 'https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/our-product/our-product-1.webp',
    title: 'Expert-Led Interviews',
    description: 'Gain access to a marketplace of vetted professionals from top tech companies.'
  },
  {
    image: 'https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/our-product/our-product-3.webp',
    title: 'Data-Driven Insights',
    description: 'Get insights to improve and optimize your sourcing and hiring process.'
  }
];

const WhySection = () => {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef();

  // Autoplay logic
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselItems.length);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  // Manual navigation resets timer
  const goTo = (idx) => {
    setCurrent(idx);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselItems.length);
    }, 5000);
  };

  return (
    <section className="w-full flex flex-col lg:flex-row items-stretch bg-slate-100 py-8 sm:py-12 lg:py-24 px-4 sm:px-6 lg:px-8">
      {/* Left Side */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-6 lg:px-20 mb-8 lg:mb-0">
        <ScrollAnimation>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-700 mb-4 text-left font-sans">
            Why The Rhive Co?
          </h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-light text-gray-900 mb-6 sm:mb-8 text-left">
            We simplify hiring<br />top-tier engineers.
          </p>
          <div className="mb-6">
            <blockquote className="text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-500 mb-6 sm:mb-8 italic text-left">
              The Rhive Co is a true game changer in the hiring space. As a hiring manager it makes my team very productive if I am not having to worry about using my team’s interviewing bandwidth
            </blockquote>
            <div className="flex items-center mt-2">
              <img src="https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/yubi-colored-logo.webp" alt="Yubi Logo" className="h-8 w-auto mr-2" />
            </div>
          </div>
        </ScrollAnimation>
      </div>
      {/* Right Side: Carousel with sliding effect, only one slide visible */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center relative px-4 sm:px-6 lg:px-20 overflow-hidden bg-white">
        <div className="w-full max-w-xl h-80 sm:h-96 flex items-center justify-center relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out h-full"
            style={{
              width: `${carouselItems.length * 100}%`,
              transform: `translateX(-${current * 100}%)`
            }}
          >
            {carouselItems.map((item, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-full h-full flex flex-col items-center justify-center px-4"
                style={{ width: '100%' }}
              >
                <img src={item.image} alt={item.title} className="w-60 sm:w-72 lg:w-80 max-w-full h-36 sm:h-44 lg:h-48 object-contain mb-6 sm:mb-8" />
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 text-center">{item.title}</h3>
                <p className="text-gray-600 text-center mb-4 text-base sm:text-lg max-w-md px-4">{item.description}</p>
              </div>
            ))}
          </div>
          {/* Carousel Dots - styled and animated */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2 mt-2 z-10">
            {carouselItems.map((_, idx) => (
              <div
                key={idx}
                onClick={() => goTo(idx)}
                style={{ 
                  width: current === idx ? '16px' : '4px',
                  height: current === idx ? '3px' : '4px',
                  backgroundColor: current === idx ? '#3b82f6' : '#9ca3af',
                  borderRadius: '2px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  minWidth: current === idx ? '16px' : '4px',
                  minHeight: current === idx ? '3px' : '4px'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySection; 