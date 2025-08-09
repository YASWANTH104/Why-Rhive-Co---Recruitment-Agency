import React from 'react';
import Hero from '../components/Home/Hero';
import Products from '../components/Home/Products';
import WhySection from '../components/Home/WhySection';
import ImpactSection from '../components/Home/ImpactSection';
import IndustrySolutions from '../components/Home/IndustrySolutions';
import CTASection from '../components/Home/CTASection';
import Footer from '../components/Footer';
import Resources from '../components/Home/Resources';

const Home = () => {
  return (
    <div className="w-full min-h-screen">
      <Hero />
      <Products />
      <WhySection />
      <ImpactSection />
      <IndustrySolutions />
      <Resources />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Home; 