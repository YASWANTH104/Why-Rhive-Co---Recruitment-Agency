import React from 'react';
import ScrollAnimation from '../ScrollAnimation';

const ImpactSection = () => {
  const stats = [
    {
      number: "2.5x",
      label: "faster hiring",
      color: "text-blue-600"
    },
    {
      number: "83%",
      label: "engineering bandwidth saved",
      color: "text-green-600"
    },
    {
      number: "4.3/5",
      label: "of candidates recommends for RecruitPro for next round",
      color: "text-purple-600"
    }
  ];

  const results = [
    {
      company: "TechCorp",
      metric: "3x reduction in time to hire",
      detail: "6 weeks to 3 weeks",
      color: "bg-blue-100",
      logo: "https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/xpressbees-colored-logo.webp",
      chart:"3x"
    },
    {
      company: "InnovateLab",
      metric: "5% increase in applicant-to-hire ratio",
      detail: "50% of applicants moving forward in interview rounds",
      color: "bg-green-100",
      logo:"https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/yubi-colored-logo.webp",
      chart: "",
    },
    {
      company: "FutureTech",
      metric: "80% reduction in interview scheduling time",
      metricContent: "in interview scheduling time",
      detail: "30% increase in applicant engagement",
      color: "bg-purple-100",
      logo: "https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/tekion-colored-logo.webp",
      chart: ""
    }
  ];

  return (
    <div>
      {/* Impact Section with Background Image */}
      <section className="py-20 bg-cover bg-center bg-no-repeat relative">
        {/* Background Image using custom class from tailwind.config */}
        <div className="absolute inset-0 bg-world-map bg-cover bg-center bg-no-repeat opacity-10"></div>
        
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gray-50/80"></div>
        
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <ScrollAnimation>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Impact
                </h2>
                <p className="text-xl text-gray-600 mb-4">
                  Global leader in technical interviewing
                </p>
              </div>
            </ScrollAnimation>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {stats.map((stat, index) => (
                <ScrollAnimation key={index} delay={index * 0.2}>
                  <div className="text-center">
                    <div className={`text-4xl md:text-5xl font-bold ${stat.color} mb-4`}>
                      {stat.number}
                    </div>
                    <p className="text-gray-600 text-lg">
                      {stat.label}
                    </p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Data-driven results section without background image */}
      <section className="py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <ScrollAnimation delay={0.6}>
              <div className="text-center mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Data-driven results
                </h3>
                <p className="text-lg text-gray-600">
                  Top brands using The Rhive Co have experienced unmatched results
                </p>
              </div>
            </ScrollAnimation>

            {/* Company Results */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((result, index) => (
                <ScrollAnimation key={index} delay={0.8 + index * 0.2}>
                  <div className={`${result.color} rounded-xl p-4 sm:p-6 hover:shadow-lg transition-shadow duration-300 flex flex-col h-full`}>
                    <img src={result.logo} alt={result.company} className="w-1/3 sm:w-2/6 h-auto mb-3 sm:mb-4" />
                    <h1 className='text-center text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-2'>{result.chart}</h1>
                    <h1 className="font-bold text-gray-900 mb-2 text-lg sm:text-xl lg:text-2xl">
                      {result.metric}
                    </h1>
                    <p className="text-gray-600 text-base sm:text-lg flex-grow">
                      {result.detail}
                    </p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ImpactSection; 