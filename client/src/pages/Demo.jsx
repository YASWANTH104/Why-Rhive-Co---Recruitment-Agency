import React, { useState } from 'react';
import { FaCheck } from 'react-icons/fa';
import Products from '../components/Home/Products';
import WhySection from '../components/Home/WhySection';
import Footer from '../components/Footer';
import ScrollAnimation from '../components/ScrollAnimation';

const Demo = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    phone: '',
    companyName: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Demo form submitted:', formData);
  };

  const features = [
    {
      icon: <FaCheck className="text-blue-600 text-lg" />,
      title: "All-in-One Interview Platform",
      description: "Conduct technical assessments, interviews, and get detailed reports seamlessly on one platform."
    },
    {
      icon: <FaCheck className="text-blue-600 text-lg" />,
      title: "Industry-Specific Expertise",
      description: "Get interviews conducted by experienced professionals with insights tailored to your industry."
    },
    {
      icon: <FaCheck className="text-blue-600 text-lg" />,
      title: "Tailored Hiring Solutions",
      description: "Customizable interview plans that fit your hiring needs, from junior roles to senior engineers."
    },
    {
      icon: <FaCheck className="text-blue-600 text-lg" />,
      title: "Unlimited Interview Capacity",
      description: "Never worry about scheduling conflicts, conduct interviews any time with our expert panel."
    }
  ];

  const trustedBy = [
    { name: "NSE", logo: "NSE" },
    { name: "barc", logo: "barc" },
    { name: "KreditBee", logo: "KreditBee" },
    { name: "NYKAA", logo: "NYKAA" },
    { name: "RANDOMTREES", logo: "RANDOMTREES" },
    { name: "RECRO", logo: "RECRO" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column - Information */}
          <div className="space-y-8">
            {/* Main Heading */}
            <ScrollAnimation>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-left">
                  Book a demo
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed text-left">
                  Hire Top Tech Talent <span className="font-bold">10x Faster</span> with our Interview-as-a-Service Platform
                </p>
              </div>
            </ScrollAnimation>

            {/* Feature List */}
            <ScrollAnimation delay={0.2}>
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                        {feature.icon}
                      </div>
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollAnimation>

            {/* Trusted By Section with Sliding Marquee */}
            <ScrollAnimation delay={0.4}>
              <div className="pt-8 border-t border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-6 text-left">Trusted by</h3>
                <div className="overflow-hidden">
                  <div 
                    className="flex whitespace-nowrap"
                    style={{
                      animation: 'marquee 8s linear infinite'
                    }}
                  >
                    {/* First set of logos */}
                    {trustedBy.map((company, index) => (
                      <div key={index} className="flex-shrink-0 mx-8 text-gray-400 hover:text-pink-500 transition-colors duration-300 cursor-pointer">
                        <div className="text-sm font-semibold">{company.logo}</div>
                      </div>
                    ))}
                    {/* Duplicate set for seamless loop */}
                    {trustedBy.map((company, index) => (
                      <div key={`duplicate-${index}`} className="flex-shrink-0 mx-8 text-gray-400 hover:text-pink-500 transition-colors duration-300 cursor-pointer">
                        <div className="text-sm font-semibold">{company.logo}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>

          {/* Right Column - Demo Request Form */}
          <ScrollAnimation delay={0.6} direction="right">
            <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-left">
                Schedule a personalized demo
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-900 mb-2 text-left">
                    Full name*
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="workEmail" className="block text-sm font-medium text-gray-900 mb-2 text-left">
                    Work email*
                  </label>
                  <input
                    type="email"
                    id="workEmail"
                    name="workEmail"
                    value={formData.workEmail}
                    onChange={handleInputChange}
                    placeholder="Enter your work email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-900 mb-2 text-left">
                    Phone*
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium text-gray-900 mb-2 text-left">
                    Company name*
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Enter your company name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2 text-left">
                    Message for us
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Tell us about your hiring needs..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gray-900 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-800 transition-colors duration-200"
                >
                  Submit
                </button>
              </form>
            </div>
          </ScrollAnimation>
        </div>
      </div>
      <ScrollAnimation delay={0.2}><Products/></ScrollAnimation>
      <ScrollAnimation delay={0.4}><WhySection /></ScrollAnimation>
      <ScrollAnimation delay={0.6}><Footer /></ScrollAnimation>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `
      }} />
    </div>
  );
};

export default Demo; 