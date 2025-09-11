import React from 'react';
import ScrollAnimation from '../ScrollAnimation';

const Resources = () => {
  return (
    <div className="min-h-[80vh] bg-[#fcf9f3] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <ScrollAnimation>
        <div className="text-center mb-8 sm:mb-10">
          <div className="text-orange-500 font-semibold tracking-wider mb-2 text-xl sm:text-2xl">Resources</div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#2a425b] mb-2">Get real-time updates with us</h2>
        </div>
      </ScrollAnimation>
      {/* Top Card: Text left, Image right */}
      <ScrollAnimation>
        <div className="w-full max-w-5xl bg-white rounded-xl shadow-sm flex flex-col lg:flex-row overflow-hidden mb-6 sm:mb-8 min-h-[200px] sm:min-h-[220px]">
          {/* Left: Text */}
          <div className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col justify-center">
            <div className="text-xs text-gray-400 font-semibold mb-2">CASE STUDY</div>
            <div className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#2a425b] mb-4">How XpressBees achieved a 3x reduction in Time-to-Hire with Intervue</div>
            <a href="#" className="text-blue-600 text-sm font-medium hover:underline mt-auto">Read more</a>
          </div>
          {/* Right: Image */}
          <div className="flex-1 flex items-center justify-center min-h-[150px] sm:min-h-[200px] lg:min-h-[220px] bg-gray-100">
            <img src="https://dummyimage.com/600x300/2a425b/fff&text=XPRESSBEES" alt="XpressBees" className="object-cover w-full h-full" />
          </div>
        </div>
      </ScrollAnimation>
      {/* Bottom Row: 3 Cards, Same Height */}
      <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <ScrollAnimation delay={0.1}>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col min-h-[240px] sm:min-h-[260px] h-full">
            <img src="https://dummyimage.com/400x200/fcf9f3/2a425b&text=Whitepaper" alt="Whitepaper" className="object-cover w-full h-28 sm:h-32" />
            <div className="p-3 sm:p-4 flex-1 flex flex-col">
              <div className="text-xs text-gray-400 font-semibold mb-1">WHITEPAPER</div>
              <div className="text-sm sm:text-base font-semibold text-[#2a425b] mb-2">Unlock the Secrets to Cutting Your Tech Hiring Time in Half</div>
              <a href="#" className="text-blue-600 text-sm font-medium hover:underline mt-auto">Read more</a>
            </div>
          </div>
        </ScrollAnimation>
        <ScrollAnimation delay={0.2}>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col min-h-[240px] sm:min-h-[260px] h-full">
            <img src="https://dummyimage.com/400x200/2a425b/fff&text=HR+Metrics" alt="HR Metrics" className="object-cover w-full h-28 sm:h-32" />
            <div className="p-3 sm:p-4 flex-1 flex flex-col">
              <div className="text-sm sm:text-base font-semibold text-[#2a425b] mb-2">The power of HR Metrics: How to measure & improve HR performance</div>
              <a href="#" className="text-blue-600 text-sm font-medium hover:underline mt-auto">Read more</a>
            </div>
          </div>
        </ScrollAnimation>
        <ScrollAnimation delay={0.3}>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col min-h-[240px] sm:min-h-[260px] h-full">
            <img src="https://dummyimage.com/400x200/1e90ff/fff&text=Webinar" alt="Webinar" className="object-cover w-full h-28 sm:h-32" />
            <div className="p-3 sm:p-4 flex-1 flex flex-col">
              <div className="text-xs text-blue-600 font-semibold mb-1">WEBINAR</div>
              <div className="text-sm sm:text-base font-semibold text-[#2a425b] mb-2">How to evaluate HR tech in the age of AI?</div>
              <a href="#" className="text-blue-600 text-sm font-medium hover:underline mt-auto">Read more</a>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </div>
  );
};

export default Resources; 