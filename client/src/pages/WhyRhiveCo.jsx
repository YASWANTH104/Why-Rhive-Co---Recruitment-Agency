import React, { useState, useEffect } from 'react';
import Footer from '../components/Footer';
import BestInClassProcess from '../components/WhyRhiveCo/BestInClassProcess';
import ScrollAnimation from '../components/ScrollAnimation';
const avatarUrls = [
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/45.jpg',
];

const featureBadges = [
  {
    icon: 'verified_user',
    label: 'Interviewer credentials',
  },
  {
    icon: 'timer',
    label: 'Report in 120 minutes',
  },
  {
    icon: 'assignment_turned_in',
    label: 'Rubrics based hiring',
  },
];



const WhyRhiveCo = () => {
  return (
    <div className="bg-white min-h-screen w-full">
      {/* Hero Section */}
      <ScrollAnimation>
      <section className="relative overflow-hidden bg-white">
        {/* Grid background */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg width="100%" height="100%" className="h-full w-full opacity-10">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <rect x="0" y="0" width="40" height="40" fill="none" stroke="#CBD5E1" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto pt-16 pb-12 px-4 flex flex-col items-center text-center">
          {/* Badge with avatars */}
          <div className="flex items-center justify-center mb-6">
            <div className="flex -space-x-2 mr-2">
              {avatarUrls.map((url, idx) => (
                <img
                  key={idx}
                  src={url}
                  alt="avatar"
                  className="w-8 h-8 rounded-full border-2 border-white shadow"
                />
              ))}
            </div>
            <span className="bg-white border border-gray-200 rounded-full px-3 py-1 text-xs font-semibold shadow text-gray-700">60k+ interviews taken already</span>
          </div>
          {/* Headline */}
          <h1 className="text-3xl md:text-5xl font-light text-gray-900 mb-4">
            We handle the <span className="font-bold">interviews</span> so your tech<br className="hidden md:block" />
            team can focus on <span className="font-bold">building innovation.</span>
          </h1>
          {/* Subheadline */}
          <div className="text-blue-700 font-semibold text-base md:text-lg my-6">Our top notch benefits</div>
          {/* Auto-scrolling marquee for feature badges */}
          <div className="w-full overflow-x-hidden mb-10">
            <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]" style={{animationDuration: '10s'}}>
              {[...featureBadges, ...featureBadges].map((badge, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-full px-6 py-2 text-base flex items-center shadow-sm mx-2 min-w-max">
                  <span className="material-icons text-blue-600 mr-2">{badge.icon}</span>{badge.label}
                </div>
              ))}
            </div>
          </div>
          <img src="https://cdn.prod.website-files.com/608e9cc36cbcc089f0998643/67358272319f92b32d0cfd9a_main.png" alt="hero" className="w-full h-auto" />
          {/* Hero Illustration (placeholder) */}
          
        </div>
      </section>
      </ScrollAnimation>

      {/* Benefits Section */}
      <ScrollAnimation delay={0.2}>
      <section className="max-w-5xl mx-auto py-12 px-4">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h2 className="text-3xl font-bold text-blue-600">3x</h2>
            <p className="text-gray-700 mt-2">reduction in time to hire</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-blue-600">5%</h2>
            <p className="text-gray-700 mt-2">increase in applicant-to-hire ratio</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-blue-600">80%</h2>
            <p className="text-gray-700 mt-2">reduction in interview scheduling time</p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8 text-center mt-8">
          <div>
            <h2 className="text-3xl font-bold text-blue-600">30%</h2>
            <p className="text-gray-700 mt-2">increase in applicant engagement</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-blue-600">50%</h2>
            <p className="text-gray-700 mt-2">of applicants moving forward in interview rounds</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-blue-600">120 min</h2>
            <p className="text-gray-700 mt-2">report turnaround time</p>
          </div>
        </div>
      </section>
      </ScrollAnimation>

      {/* Wavy CTA Section */}
      <ScrollAnimation delay={0.4}>
      <section className="relative flex flex-col items-center justify-center py-16 bg-white">
        <h2 className="text-3xl md:text-4xl font-light text-center mb-6">Recruit exceptional tech talent</h2>
        <button className="flex items-center bg-black text-white px-8 py-3 rounded-full text-lg font-medium mb-8 shadow hover:bg-gray-900 transition">
          Request a demo
          {/* Arrow up right SVG icon */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 ml-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
          </svg>
        </button>
        {/* Wavy dashed line SVG */}
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-20 md:h-28 lg:h-32 mb-2">
          <path d="M0 60 Q 360 0 720 60 T 1440 60" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="12 12" fill="none" />
        </svg>
        <ScrollAnimation delay={0.2}><BestInClassProcess /></ScrollAnimation>
      </section>
      </ScrollAnimation>

      {/* Rhive Co Advantage Timeline Section */}
      <ScrollAnimation delay={0.6}>
      <section className="flex flex-col items-center justify-center py-16 bg-white">
        <h1 className="text-center text-gray-600 text-4xl font-medium mb-12 tracking-wide">The Rhive Co advantage</h1>
        <div className="relative w-full max-w-6xl mx-auto rounded-3xl shadow-lg bg-white px-8 py-16">
          
          <div className="flex flex-col gap-32">
            {/* Step 1: Expert-led interviews */}
            <div className="flex items-start gap-8 md:gap-16 relative">
              {/* Icon circle */}
              <div className="flex flex-col items-center min-w-[48px]">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-black text-white shadow-lg">
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-3/5">
                  <h3 className="text-3xl md:text-4xl font-light mb-4 font-sans">
                    Expert-led <span className="font-bold">interviews</span>
                  </h3>
                  <p className="text-gray-700 text-lg font-sans leading-relaxed">
                    Access a <span className="font-bold">marketplace</span> of vetted professionals from <span className="font-bold">top tech companies</span> who bring real-world insights <span className="font-bold">beyond typical assessments</span>.
                  </p>
                </div>
                
                {/* Expert cards */}
                <div className="md:w-2/5 flex flex-row gap-2">
                  {/* Card 1 */}
                  <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100 flex-1 min-w-0">
                    <div className="flex flex-col items-center text-center mb-3">
                      <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Smita Ranjan" className="w-12 h-12 rounded-full object-cover mb-2" />
                      <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-semibold mb-1">Top Expert</span>
                      <div className="font-bold text-gray-900 text-sm">Smita Ranjan</div>
                      <div className="text-xs text-gray-500">7 yrs | Infosys</div>
                    </div>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li className="flex items-center gap-1">
                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                        <span className="truncate">1000+ interviews</span>
                      </li>
                      <li className="flex items-center gap-1">
                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                        <span className="truncate">Strategy</span>
                      </li>
                    </ul>
                  </div>
                  
                  {/* Card 2 */}
                  <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100 flex-1 min-w-0">
                    <div className="flex flex-col items-center text-center mb-3">
                      <img src="https://randomuser.me/api/portraits/men/65.jpg" alt="Kajal Kaushik" className="w-12 h-12 rounded-full object-cover mb-2" />
                      <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-semibold mb-1">Top Expert</span>
                      <div className="font-bold text-gray-900 text-sm">Kajal Kaushik</div>
                      <div className="text-xs text-gray-500">7 yrs | Google</div>
                    </div>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li className="flex items-center gap-1">
                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                        <span className="truncate">1000+ interviews</span>
                      </li>
                      <li className="flex items-center gap-1">
                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                        <span className="truncate">Strategy</span>
                      </li>
                    </ul>
                  </div>
                  
                  {/* Card 3 */}
                  <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100 flex-1 min-w-0">
                    <div className="flex flex-col items-center text-center mb-3">
                      <img src="https://randomuser.me/api/portraits/men/66.jpg" alt="Umesh Roy" className="w-12 h-12 rounded-full object-cover mb-2" />
                      <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-semibold mb-1">Top Expert</span>
                      <div className="font-bold text-gray-900 text-sm">Umesh Roy</div>
                      <div className="text-xs text-gray-500">7 yrs | Zomato</div>
                    </div>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li className="flex items-center gap-1">
                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                        <span className="truncate">1000+ interviews</span>
                      </li>
                      <li className="flex items-center gap-1">
                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                        <span className="truncate">Strategy</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Step 2: Rapid feedback cycle */}
            <div className="flex items-start gap-8 md:gap-16 relative">
              {/* Icon circle */}
              <div className="flex flex-col items-center min-w-[48px]">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-black text-white shadow-lg">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="4" y="4" width="16" height="16" rx="2" stroke="white" strokeWidth="2" fill="black"/>
                    <path d="M8 9h8M8 13h6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-3/5">
                  <h3 className="text-3xl md:text-4xl font-light mb-4 font-sans">
                    Rapid <span className="font-bold">feedback</span> cycle
                  </h3>
                  <p className="text-gray-700 text-lg font-sans leading-relaxed">
                    Get <span className="font-bold">detailed reports</span> with actionable feedback within <span className="font-bold">120 minutes</span>, enabling swift, effective hiring decisions.
                  </p>
                </div>
                
                {/* Image */}
                <div className="md:w-2/5 flex justify-center md:justify-end">
                  <img src="https://cdn.prod.website-files.com/608e9cc36cbcc089f0998643/67519e70ca91b0d52eba208d_Group%20290199.png" alt="Rapid feedback cycle" className="w-full max-w-md h-auto object-contain rounded-2xl shadow-lg" />
                </div>
              </div>
            </div>
            
            {/* Step 3: Transparent process */}
            <div className="flex items-start gap-8 md:gap-16 relative">
              {/* Icon circle */}
              <div className="flex flex-col items-center min-w-[48px]">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-black text-white shadow-lg">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" rx="2" stroke="white" strokeWidth="2" fill="black"/>
                    <path d="M9 9h6v6H9z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-3/5">
                  <h3 className="text-3xl md:text-4xl font-light mb-4 font-sans">
                    Transparent <span className="font-bold">process</span>
                  </h3>
                  <p className="text-gray-700 text-lg font-sans leading-relaxed">
                    Post-interview feedback includes <span className="font-bold">interviewer credentials</span>, with interviews conducted on camera, fostering trust and fair evaluations.
                  </p>
                </div>
                
                {/* Image */}
                <div className="md:w-2/5 flex justify-center md:justify-end">
                  <img src="https://cdn.prod.website-files.com/608e9cc36cbcc089f0998643/67519e5efb61e56d39d3719d_Group%20290193.png" alt="Transparent process" className="w-full max-w-md h-auto object-contain rounded-2xl shadow-lg" />
                </div>
              </div>
            </div>
            
            {/* Step 4: Seamless integration */}
            <div className="flex items-start gap-8 md:gap-16 relative">
              {/* Icon circle */}
              <div className="flex flex-col items-center min-w-[48px]">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-black text-white shadow-lg">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" fill="black"/>
                    <path d="M8 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-3/5">
                  <h3 className="text-3xl md:text-4xl font-light mb-4 font-sans">
                    Seamless <span className="font-bold">integration</span>
                  </h3>
                  <p className="text-gray-700 text-lg font-sans leading-relaxed">
                    Easily integrates with your <span className="font-bold">ATS and recruitment tools</span>, optimizing your workflow with a user-friendly interface.
                  </p>
                </div>
                
                {/* Image */}
                <div className="md:w-2/5 flex justify-center md:justify-end">
                  <img src="https://cdn.prod.website-files.com/608e9cc36cbcc089f0998643/67519e65a88422dd88f5bca9_Frame%201272637453.png" alt="Seamless integration" className="w-full max-w-md h-auto object-contain rounded-2xl shadow-lg" />
                </div>
              </div>
            </div>
            
            {/* Step 5: Candidate experience */}
            <div className="flex items-start gap-8 md:gap-16 relative">
              {/* Icon circle */}
              <div className="flex flex-col items-center min-w-[48px]">
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-black text-white shadow-lg">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" fill="black"/>
                    <path d="M12 16v-4M12 8h.01" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-3/5">
                  <h3 className="text-3xl md:text-4xl font-light mb-4 font-sans">
                    Candidate <span className="font-bold">experience</span>
                  </h3>
                  <p className="text-gray-700 text-lg font-sans leading-relaxed">
                    Deliver structured, expert-led interviews that close hires quickly, ensuring candidates feel <span className="font-bold">valued and engaged</span>.
                  </p>
                </div>
                
                {/* Image */}
                <div className="md:w-2/5 flex justify-center md:justify-end">
                  <img src="https://cdn.prod.website-files.com/608e9cc36cbcc089f0998643/67358272319f92b32d0cfd9a_main.png" alt="Candidate experience" className="w-full max-w-md h-auto object-contain rounded-2xl shadow-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </ScrollAnimation>

      {/* Scale Your Hiring Section */}
      <ScrollAnimation delay={1}>
      <section className="flex flex-col items-center justify-center py-16 bg-white">
        {/* Top Section */}
        <div className="text-center mb-12 max-w-4xl mx-auto px-4">
          {/* Badge */}
          <div className="inline-flex items-center bg-[#14214A] text-white text-xs px-4 py-2 rounded-full font-semibold mb-6">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
            </svg>
            One platform, endless possibilities
          </div>
          
          {/* Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Scale your hiring effortlessly
          </h2>
          
          {/* Description */}
          <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
            Whether you're a <span className="font-bold">startup</span>, looking to scale or an <span className="font-bold">established company</span> managing a global hiring operation, Rhive Co adapts to your needs.
          </p>
          
          {/* CTA Button */}
          <div className='flex justify-center'>
          <button className="flex items-center bg-black text-white px-8 py-3 rounded-lg text-lg font-semibold shadow hover:bg-gray-900 transition">
            Book a demo
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
            </svg>
          </button>
          </div>
        </div>
        
        {/* Wavy dashed lines */}
        <div className="w-full max-w-6xl mx-auto px-4 mb-12">
          <svg viewBox="0 0 1200 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-8">
            <path d="M0 30 Q 300 50 600 30 T 1200 30" stroke="#D1D5DB" strokeWidth="2" strokeDasharray="8 8" fill="none"/>
          </svg>
        </div>
        
        {/* Feature Cards - Horizontal Layout */}
        <div className="flex flex-col md:flex-row gap-6 max-w-6xl mx-auto px-4">
          {/* Card 1: Dynamic interviewer scaling */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center flex-1">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H17c-.8 0-1.54.37-2.01 1l-1.7 2.26V16h-1.5v6h5z"/>
                  <path d="M12.5 11.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S11 9.17 11 10s.67 1.5 1.5 1.5z"/>
                  <path d="M5.5 6c1.11 0 2-.89 2-2s-.89-2-2-2-2 .89-2 2 .89 2 2 2zm2 16v-7H9V9c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v6h1.5v7h4z"/>
                  <path d="M8 12h8M8 16h6" stroke="currentColor" strokeWidth="1" fill="none"/>
                </svg>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Dynamic interviewer scaling</h3>
            <p className="text-sm text-gray-600">Auto-adjust the number of interviewers based on your hiring volume.</p>
          </div>

          {/* Card 2: Get unmatched reliability */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center flex-1">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                  <path d="M12 7l2 2 4-4"/>
                  <path d="M12 12l-1.5 1.5L9 12"/>
                </svg>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Get unmatched reliability</h3>
            <p className="text-sm text-gray-600">Ensure a smooth hiring process with scheduling support, keeping every candidate on track, even in high-volume periods.</p>
          </div>

          {/* Card 3: Enterprise level security */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center flex-1">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z"/>
                  <circle cx="12" cy="16" r="1"/>
                </svg>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Enterprise level security</h3>
            <p className="text-sm text-gray-600">Protect your data with robust privacy measures designed for today's challenges.</p>
          </div>
        </div>
        
        {/* Bottom wavy dashed line */}
        <div className="w-full max-w-6xl mx-auto px-4 mt-12">
          <svg viewBox="0 0 1200 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-8">
            <path d="M0 30 Q 300 50 600 30 T 1200 30" stroke="#D1D5DB" strokeWidth="2" strokeDasharray="8 8" fill="none"/>
          </svg>
        </div>
      </section>
      </ScrollAnimation>

      {/* Testimonials Section */}
      <ScrollAnimation delay={1.2}>
      <section className="max-w-5xl mx-auto py-12 px-4">
        <h2 className="text-2xl font-bold text-blue-700 text-center mb-8">Testimonials</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-700 italic">"Rhive Co is a true game changer in the hiring space. As a hiring manager, it makes my team very productive if I am not having to worry about using my team’s interviewing bandwidth."</p>
            <p className="mt-4 font-semibold text-blue-600">Karthik Sura, Senior Engineering Manager</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-700 italic">"I cannot imagine our hiring without Rhive Co now. Finding interviewers' bandwidth was the biggest frustration that Rhive Co solves seamlessly."</p>
            <p className="mt-4 font-semibold text-blue-600">Anupriya Krishnan, Senior Director, Talent Acquisition</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-700 italic">"Rhive Co helped us save a lot of recruiting bandwidth. Their product helped us build reliance over how they could actually emulate our internal hiring process so seamlessly."</p>
            <p className="mt-4 font-semibold text-blue-600">Niladri Sekhar, Senior Manager, Talent Acquisition</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-700 italic">"Rhive Co is a go-to hiring partner. Hiring is the biggest pain of a founder and Rhive Co solves the bandwidth problem so beautifully. My team can now focus only on building products."</p>
            <p className="mt-4 font-semibold text-blue-600">Kush Taneja, Senior Founder</p>
          </div>
        </div>
      </section>
      </ScrollAnimation>

      {/* Call to Action */}
      <ScrollAnimation delay={1.4}>
      <section className="bg-blue-600 py-12 px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Join the future of hiring</h2>
        <p className="text-lg text-blue-100 mb-6">Find how Rhive Co can reduce your time-to-hire, enhance candidate insights, and help you scale your engineering team effortlessly.</p>
        <button className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg shadow hover:bg-blue-50">Book a demo</button>
      </section>
      </ScrollAnimation>
          <ScrollAnimation delay={1.6}><Footer /></ScrollAnimation>
    </div>
  );
};

export default WhyRhiveCo; 