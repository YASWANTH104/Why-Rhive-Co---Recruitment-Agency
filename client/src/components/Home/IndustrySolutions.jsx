import React, { useState, useEffect } from 'react';
import ScrollAnimation from '../ScrollAnimation';

const industryData = [
  {
    id: 'product-enterprises',
    name: 'Product Enterprises',
    title: 'Product Enterprises',
    subtitle: 'Build high-performing engineering teams',
    description: 'Scale your product development with top-tier engineering talent. Our platform helps you identify, assess, and hire the best engineers for your product teams.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
    similarCompanies: ['Microsoft', 'Google', 'Apple', 'Meta']
  },
  {
    id: 'it-staffing',
    name: 'IT Staffing',
    title: 'IT Staffing',
    subtitle: 'Streamline your recruitment process',
    description: 'Accelerate your IT staffing with our comprehensive assessment platform. Reduce time-to-hire and improve candidate quality.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=300&fit=crop',
    similarCompanies: ['Accenture', 'TCS', 'Infosys', 'Wipro']
  },
  {
    id: 'startups',
    name: 'Startups',
    title: 'Startups',
    subtitle: 'Scale your tech teams fast with minimal effort',
    description: 'Rapidly build your engineering team with pre-vetted candidates. Perfect for startups looking to scale quickly without compromising on quality.',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=500&h=300&fit=crop',
    similarCompanies: ['M2P', 'barcl', 'KreditBee', 'NYKAA']
  },
  {
    id: 'it-services',
    name: 'IT Services',
    title: 'IT Services',
    subtitle: 'Deliver exceptional client solutions',
    description: 'Enhance your service delivery with skilled engineers. Our platform helps you build teams that exceed client expectations.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&h=300&fit=crop',
    similarCompanies: ['IBM', 'Oracle', 'SAP', 'Salesforce']
  },
  {
    id: 'universities',
    name: 'Universities/Colleges',
    title: 'Universities/Colleges',
    subtitle: 'Prepare students for industry success',
    description: 'Bridge the gap between academia and industry. Help your students develop the skills needed for today\'s tech workforce.',
    image: 'https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/solutions/college.webp',
    similarCompanies: ['MIT', 'Stanford', 'Harvard', 'Berkeley']
  }
];

const IndustrySolutions = () => {
  const [activeIndex, setActiveIndex] = useState(2); // Start with Startups as shown in screenshot
  const [arrowPosition, setArrowPosition] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const [slideDirection, setSlideDirection] = useState('right');

  useEffect(() => {
    // Auto-advance every 3 seconds
    const interval = setInterval(() => {
      setIsSliding(true);
      setSlideDirection('right');
      
      setTimeout(() => {
        setActiveIndex((prevIndex) => (prevIndex + 1) % industryData.length);
        setIsSliding(false);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Calculate arrow position based on active index
    const itemHeight = 50; // Reduced height to match screenshot spacing
    const newPosition = activeIndex * itemHeight;
    setArrowPosition(newPosition);
  }, [activeIndex]);

  // Calculate the height of the blue traveled path
  const traveledPathHeight = arrowPosition + 12; // 12px is the dot radius

  return (
    <section className="w-full flex flex-col lg:flex-row bg-white min-h-[80vh]">
      {/* Left Side - Industry Categories with Sliding Arrow */}
      <div className="w-full lg:w-1/2 bg-gray-100 p-6 sm:p-8 lg:p-12 flex items-center justify-center">
        <ScrollAnimation>
          <div className="max-w-md">
            <h3 className="text-blue-600 text-base sm:text-lg font-semibold mb-4">Industry solutions</h3>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">Our solutions tailored for your industry</h2>
            
            {/* Industry List with Sliding Arrow */}
            <div className="relative">
              {/* Black Vertical Line */}
              <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-black"></div>
              
              {/* Blue Traveled Path */}
              <div 
                className="absolute left-3 top-0 w-0.5 bg-blue-600 transition-all duration-1000 ease-in-out"
                style={{ height: `${traveledPathHeight}px` }}
              ></div>
              
              {/* Sliding Blue Dot */}
              <div 
                className="absolute left-2.5 w-2 h-2 bg-blue-600 rounded-full transition-all duration-1000 ease-in-out z-10"
                style={{ top: `${arrowPosition + 12}px` }}
              ></div>
              
              {/* Industry Items */}
              <div className="ml-8 sm:ml-10 lg:ml-12 space-y-4 sm:space-y-6">
                {industryData.map((industry, index) => (
                  <div
                    key={industry.id}
                    className={`text-left transition-all duration-300 ${
                      activeIndex === index 
                        ? 'text-blue-600 font-semibold' 
                        : 'text-black'
                    }`}
                  >
                    <span className="text-base sm:text-lg">{industry.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </div>

      {/* Right Side - Dynamic Content */}
      <div className="w-full lg:w-1/2 bg-blue-900 p-6 sm:p-8 lg:p-12 flex items-center overflow-hidden">
        <div 
          className={`max-w-lg text-white transition-all duration-500 ease-in-out ${
            isSliding 
              ? slideDirection === 'right' 
                ? 'transform translate-x-full opacity-0' 
                : 'transform -translate-x-full opacity-0'
              : 'transform translate-x-0 opacity-100'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-left">{industryData[activeIndex].title}</h2>
          <p className="text-lg sm:text-xl text-blue-100 mb-6 text-left">{industryData[activeIndex].subtitle}</p>
          <p className="text-blue-200 mb-6 sm:mb-8 leading-relaxed text-left text-sm sm:text-base">{industryData[activeIndex].description}</p>
          
          {/* Image */}
          <div className="mb-6 sm:mb-8">
            <img 
              src={industryData[activeIndex].image} 
              alt={industryData[activeIndex].title}
              className="w-full h-40 sm:h-48 object-cover rounded-lg"
            />
          </div>
          
          {/* Similar Companies */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Similar companies</h4>
            <div className="flex flex-wrap gap-2 sm:gap-4">
              {industryData[activeIndex].similarCompanies.map((company, index) => (
                <div 
                  key={index}
                  className="bg-white bg-opacity-10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustrySolutions; 