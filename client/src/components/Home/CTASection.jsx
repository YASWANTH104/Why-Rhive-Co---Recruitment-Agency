import React from 'react';
import ScrollAnimation from '../ScrollAnimation';
import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollAnimation>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to streamline your interview process?
            </h2>
          </ScrollAnimation>
          
          <ScrollAnimation delay={0.2}>
            <p className="text-xl text-blue-100 mb-8">
              Discover how our interview-as-a-service can transform your recruitment strategy
            </p>
          </ScrollAnimation>
          
          <ScrollAnimation delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/demo" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg text-center">
                Request demo
              </Link>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default CTASection; 