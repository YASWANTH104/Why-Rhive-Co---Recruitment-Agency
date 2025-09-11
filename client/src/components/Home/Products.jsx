import React from 'react';
import ScrollAnimation from '../ScrollAnimation';

const Products = () => {
  const products = [
    {
      id: 1,
      title: "AI Screen",
      subtitle: "AI-Based Candidate Screening",
      description: "Hygiene and Technical Checks",
      color: "bg-black",
      text:"text-white",
      image: "https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/our-product/our-product-1.webp"
    },
    {
      id: 2,
      title: "Interview as a Service",
      subtitle: "Expert-Led Technical Interviews",
      description: "Save 80% time on initial rounds and speed up hiring",
      color: "bg-blue-200",
      text:"text-black",
      image: "https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/our-product/IntervuePlatform.webp"
    },
    {
      id: 3,
      title: "Insights",
      subtitle: "Data-Driven Analytics",
      description: "Get Insights to Improve and optimise sourcing",
      color: "bg-purple-50 border-purple-200",
      image:"https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/our-product/our-product-3.webp"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <ScrollAnimation>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our products
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive support for your entire hiring process
              </p>
              <p className="text-lg text-gray-500 mt-4 max-w-4xl mx-auto">
                The Rhive Co combines human expertise with technology to seamlessly integrate into your process, 
                adding value at every stage of the hiring funnel.
              </p>
            </div>
          </ScrollAnimation>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {products.map((product, index) => (
              <ScrollAnimation key={product.id} delay={index * 0.2}>
                <div 
                  className={`${product.color} border-2 rounded-xl p-4 sm:p-6 lg:p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${product.text} h-full flex flex-col`}
                >
                  <div className="text-center flex flex-col h-full">
                    <img src={product.image} alt={product.title} className="w-full h-auto mb-4 sm:mb-5" />
                    <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-left">
                      {product.title}
                    </h3>
                    <h4 className="text-base sm:text-lg font-semibold mb-1 text-left">
                      {product.subtitle}
                    </h4>
                    <p className="text-sm sm:text-base leading-relaxed text-left flex-grow">
                      {product.description}
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>

          {/* Additional Features */}
          <ScrollAnimation delay={0.6}>
            <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="text-center">
                <div className="bg-blue-100 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl">⚡</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Fast Results</h4>
                <p className="text-xs sm:text-sm text-gray-600">Get detailed reports within 120 minutes</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl">👥</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Expert Network</h4>
                <p className="text-xs sm:text-sm text-gray-600">Access to vetted professionals from top companies</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl">🎥</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Transparent Process</h4>
                <p className="text-xs sm:text-sm text-gray-600">Interviews conducted on camera with full visibility</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="text-xl sm:text-2xl">📈</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Scalable Solution</h4>
                <p className="text-xs sm:text-sm text-gray-600">Handle multiple interviews simultaneously</p>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default Products; 