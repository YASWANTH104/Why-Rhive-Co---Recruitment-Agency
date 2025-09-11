import React from 'react';
import ScrollAnimation from '../ScrollAnimation';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left">
              {/* Main Headline */}
              <ScrollAnimation delay={0.2}>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                  Save your{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                    Engineering
                  </span>{' '}
                  <br />
                  Bandwidth
                </h1>
              </ScrollAnimation>
              
              {/* Subtitle */}
              <ScrollAnimation delay={0.4}>
                <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                  We handle the Interviews so your tech teams can focus on building Innovation
                </p>
              </ScrollAnimation>
              
              {/* CTA Button */}
              <ScrollAnimation delay={0.6}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/demo" className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-center w-fit flex items-center justify-center gap-2">
                    Request demo
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                  <button className="hidden sm:block border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300">
                    Watch how it works
                  </button>
                </div>
              </ScrollAnimation>
            </div>

            {/* Right Video Section */}
            <div className="relative flex flex-col items-center mt-12 lg:mt-0">
              {/* Top Video Call Window (Woman) - Slightly Right */}
              <ScrollAnimation delay={0.3} direction="right">
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform rotate-1 w-64 sm:w-72 lg:w-80 ml-4 sm:ml-6 lg:ml-8 z-10">
                  <div className="bg-gray-800 p-2 sm:p-3 lg:p-4 flex items-center">
                    <div className="flex space-x-1 sm:space-x-2">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                  <div className="relative w-full h-32 sm:h-36 lg:h-40">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                      src="https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/hero/women.mp4"
                    />
                  </div>
                </div>
              </ScrollAnimation>

              {/* Bottom Video Call Window (Man) - Overlapping */}
              <ScrollAnimation delay={0.6} direction="left">
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform -rotate-1 w-64 sm:w-72 lg:w-80 -ml-6 sm:-ml-8 lg:-ml-12 -mt-2 sm:-mt-3 lg:-mt-4 z-20">
                  <div className="bg-gray-100 p-2 sm:p-3 lg:p-4 flex items-center">
                    <div className="flex space-x-1 sm:space-x-2">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-400 rounded-full"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-300 rounded-full"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full"></div>
                    </div>
                  </div>
                  <div className="relative w-full h-32 sm:h-36 lg:h-40">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                      src="https://d2b1cooxpkirg1.cloudfront.net/publicAssets/homepage/hero/man.mp4"
                    />
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>

          {/* Trust indicators - Horizontal Scrolling Company Logos */}
          <ScrollAnimation delay={1.2}>
            <div className="mt-12 sm:mt-16 lg:mt-20">
              <p className="text-sm text-gray-500 mb-6 sm:mb-8 text-center">Trusted by leading companies worldwide</p>
              
              {/* Horizontal Scrolling Container */}
              <div className="relative overflow-hidden">
                {/* Gradient overlays for smooth fade effect */}
                <div className="absolute left-0 top-0 w-10 sm:w-20 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
                <div className="absolute right-0 top-0 w-10 sm:w-20 h-full bg-gradient-to-l from-white to-transparent z-10"></div>
                
                {/* Scrolling logos container */}
                <div className="flex animate-scroll-logos">
                  {/* First set of logos */}
                  <div className="flex items-center space-x-8 sm:space-x-12 lg:space-x-16 whitespace-nowrap">
                    {/* Microsoft */}
                    <div className="flex items-center justify-center h-8 sm:h-10 lg:h-12 w-20 sm:w-24 lg:w-32 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 88 88" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#f25022" d="M0 0h42v42H0z"/>
                        <path fill="#7fba00" d="M46 0h42v42H46z"/>
                        <path fill="#00a4ef" d="M0 46h42v42H0z"/>
                        <path fill="#ffb900" d="M46 46h42v42H46z"/>
                      </svg>
                    </div>
                    
                    {/* Google */}
                    <div className="flex items-center justify-center h-8 sm:h-10 lg:h-12 w-18 sm:w-22 lg:w-28 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    </div>
                    
                    {/* Amazon */}
                    <div className="flex items-center justify-center h-12 w-32 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 448 512" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#FF9900" d="M257.2 162.7c-48.7 1.3-97.4 5.4-145.7 11.9-2.1.3-4.3.6-6.4.9-17.6-67.2-25.7-129.1-26.2-130.4-.1-.3-.1-.5-.2-.7-1.8-3.2-5.8-5.1-9.9-5.1H18.1c-5.9 0-10.7 4.8-10.7 10.7 0 1.3.2 2.6.6 3.8 2.5 9.3 20.9 79.5 93 131.4-35.3 60.4-51.2 105.5-54.9 115.7-12.3-4.9-24.9-8-38.6-8-65.6 0-118.9 53.4-118.9 118.9S81.8 482.5 147.4 482.5s118.9-53.4 118.9-118.9c0-13.7-2.4-26.9-6.7-39.3-8.9 2.5-17.9 4.7-27.1 6.4-6.5 15.1-16.5 29.2-29.4 41.3-45.5 43.7-105.6 68.4-169.4 68.4-103.8 0-188.1-84.3-188.1-188.1S84.6 106.2 188.4 106.2c32.9 0 64.6 8.4 92.6 24.4 4.9-15.7 8.1-32.1 9.6-48.9C264.9 162.5 261.2 162.7 257.2 162.7zM381.6 133.1c5.1-8.9 6.7-18.9 5.4-29.5-6.1-47.9-54.5-83.8-102.4-77.7-36.3 4.2-68.8 30.4-80.7 65.8-1.5 4.6-2.3 9.3-2.6 14.1-22.2-2-44.7-3.5-67.1-3.5-105.9 0-191.8 85.9-191.8 191.8s85.9 191.8 191.8 191.8 191.8-85.9 191.8-191.8c0-2.1-.1-4.1-.2-6.2C425.1 168.6 410.9 149.7 381.6 133.1z"/>
                      </svg>
                    </div>
                    
                    {/* Meta */}
                    <div className="flex items-center justify-center h-8 sm:h-10 lg:h-12 w-16 sm:w-20 lg:w-24 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#0668E1" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </div>
                    
                    {/* Apple */}
                    <div className="flex items-center justify-center h-8 sm:h-10 lg:h-12 w-18 sm:w-22 lg:w-28 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#000000" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                      </svg>
                    </div>
                    
                    {/* Netflix */}
                    <div className="flex items-center justify-center h-12 w-32 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#E50914" d="M5.398 0v.006c3.028 8.556 5.37 15.175 6.348 19.845.477 2.67.924 9.673 1.854 19.149H24V0H5.398zM.002 0v23.521c1.904 5.618 3.41 9.275 4.378 11.479H24V0H.002z"/>
                      </svg>
                    </div>
                    
                    {/* Uber */}
                    <div className="flex items-center justify-center h-8 sm:h-10 lg:h-12 w-18 sm:w-22 lg:w-28 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#000000" d="M0 7.5c0 1.4 1.1 2.5 2.5 2.5S5 8.9 5 7.5 3.9 5 2.5 5 0 6.1 0 7.5zM7.5 0C8.9 0 10 1.1 10 2.5S8.9 5 7.5 5 5 3.9 5 2.5 6.1 0 7.5 0zM7.5 10C8.9 10 10 11.1 10 12.5S8.9 15 7.5 15 5 13.9 5 12.5 6.1 10 7.5 10zM12.5 0C13.9 0 15 1.1 15 2.5S13.9 5 12.5 5 10 3.9 10 2.5 11.1 0 12.5 0zM15 7.5c0 1.4 1.1 2.5 2.5 2.5S20 8.9 20 7.5 18.9 5 17.5 5 15 6.1 15 7.5zM12.5 10C13.9 10 15 11.1 15 12.5S13.9 15 12.5 15 10 13.9 10 12.5 11.1 10 12.5 10zM7.5 20C8.9 20 10 21.1 10 22.5S8.9 25 7.5 25 5 23.9 5 22.5 6.1 20 7.5 20zM15 17.5c0 1.4 1.1 2.5 2.5 2.5S20 18.9 20 17.5 18.9 15 17.5 15 15 16.1 15 17.5zM12.5 20C13.9 20 15 21.1 15 22.5S13.9 25 12.5 25 10 23.9 10 22.5 11.1 20 12.5 20z"/>
                      </svg>
                    </div>
                    
                    {/* Airbnb */}
                    <div className="flex items-center justify-center h-12 w-32 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#FF5A5F" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                      </svg>
                    </div>
                    
                    {/* Spotify */}
                    <div className="flex items-center justify-center h-8 sm:h-10 lg:h-12 w-18 sm:w-22 lg:w-28 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#1DB954" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                      </svg>
                    </div>
                    
                    {/* Stripe */}
                    <div className="flex items-center justify-center h-12 w-32 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#6772E5" d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218 0 4.039 2.467 5.76 6.476 7.219 2.585.831 3.47 1.426 3.47 2.338 0 .914-.796 1.431-2.126 1.431-1.72 0-4.516-.924-6.378-2.168l-.9 5.555C5.683 22.905 8.764 24 12.165 24c2.535 0 4.49-.624 5.906-1.813 1.648-1.305 2.467-3.256 2.467-5.831 0-4.086-2.562-5.822-6.562-7.206zM24 16.716V0h-5.98v16.716H24z"/>
                      </svg>
                    </div>
                  </div>
                  
                  {/* Duplicate set for seamless loop */}
                  <div className="flex items-center space-x-8 sm:space-x-12 lg:space-x-16 whitespace-nowrap">
                    {/* Microsoft */}
                    <div className="flex items-center justify-center h-8 sm:h-10 lg:h-12 w-20 sm:w-24 lg:w-32 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 88 88" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#f25022" d="M0 0h42v42H0z"/>
                        <path fill="#7fba00" d="M46 0h42v42H46z"/>
                        <path fill="#00a4ef" d="M0 46h42v42H0z"/>
                        <path fill="#ffb900" d="M46 46h42v42H46z"/>
                      </svg>
                    </div>
                    
                    {/* Google */}
                    <div className="flex items-center justify-center h-8 sm:h-10 lg:h-12 w-18 sm:w-22 lg:w-28 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    </div>
                    
                    {/* Amazon */}
                    <div className="flex items-center justify-center h-12 w-32 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 448 512" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#FF9900" d="M257.2 162.7c-48.7 1.3-97.4 5.4-145.7 11.9-2.1.3-4.3.6-6.4.9-17.6-67.2-25.7-129.1-26.2-130.4-.1-.3-.1-.5-.2-.7-1.8-3.2-5.8-5.1-9.9-5.1H18.1c-5.9 0-10.7 4.8-10.7 10.7 0 1.3.2 2.6.6 3.8 2.5 9.3 20.9 79.5 93 131.4-35.3 60.4-51.2 105.5-54.9 115.7-12.3-4.9-24.9-8-38.6-8-65.6 0-118.9 53.4-118.9 118.9S81.8 482.5 147.4 482.5s118.9-53.4 118.9-118.9c0-13.7-2.4-26.9-6.7-39.3-8.9 2.5-17.9 4.7-27.1 6.4-6.5 15.1-16.5 29.2-29.4 41.3-45.5 43.7-105.6 68.4-169.4 68.4-103.8 0-188.1-84.3-188.1-188.1S84.6 106.2 188.4 106.2c32.9 0 64.6 8.4 92.6 24.4 4.9-15.7 8.1-32.1 9.6-48.9C264.9 162.5 261.2 162.7 257.2 162.7zM381.6 133.1c5.1-8.9 6.7-18.9 5.4-29.5-6.1-47.9-54.5-83.8-102.4-77.7-36.3 4.2-68.8 30.4-80.7 65.8-1.5 4.6-2.3 9.3-2.6 14.1-22.2-2-44.7-3.5-67.1-3.5-105.9 0-191.8 85.9-191.8 191.8s85.9 191.8 191.8 191.8 191.8-85.9 191.8-191.8c0-2.1-.1-4.1-.2-6.2C425.1 168.6 410.9 149.7 381.6 133.1z"/>
                      </svg>
                    </div>
                    
                    {/* Meta */}
                    <div className="flex items-center justify-center h-8 sm:h-10 lg:h-12 w-16 sm:w-20 lg:w-24 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#0668E1" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </div>
                    
                    {/* Apple */}
                    <div className="flex items-center justify-center h-8 sm:h-10 lg:h-12 w-18 sm:w-22 lg:w-28 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#000000" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                      </svg>
                    </div>
                    
                    {/* Netflix */}
                    <div className="flex items-center justify-center h-12 w-32 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#E50914" d="M5.398 0v.006c3.028 8.556 5.37 15.175 6.348 19.845.477 2.67.924 9.673 1.854 19.149H24V0H5.398zM.002 0v23.521c1.904 5.618 3.41 9.275 4.378 11.479H24V0H.002z"/>
                      </svg>
                    </div>
                    
                    {/* Uber */}
                    <div className="flex items-center justify-center h-8 sm:h-10 lg:h-12 w-18 sm:w-22 lg:w-28 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#000000" d="M0 7.5c0 1.4 1.1 2.5 2.5 2.5S5 8.9 5 7.5 3.9 5 2.5 5 0 6.1 0 7.5zM7.5 0C8.9 0 10 1.1 10 2.5S8.9 5 7.5 5 5 3.9 5 2.5 6.1 0 7.5 0zM7.5 10C8.9 10 10 11.1 10 12.5S8.9 15 7.5 15 5 13.9 5 12.5 6.1 10 7.5 10zM12.5 0C13.9 0 15 1.1 15 2.5S13.9 5 12.5 5 10 3.9 10 2.5 11.1 0 12.5 0zM15 7.5c0 1.4 1.1 2.5 2.5 2.5S20 8.9 20 7.5 18.9 5 17.5 5 15 6.1 15 7.5zM12.5 10C13.9 10 15 11.1 15 12.5S13.9 15 12.5 15 10 13.9 10 12.5 11.1 10 12.5 10zM7.5 20C8.9 20 10 21.1 10 22.5S8.9 25 7.5 25 5 23.9 5 22.5 6.1 20 7.5 20zM15 17.5c0 1.4 1.1 2.5 2.5 2.5S20 18.9 20 17.5 18.9 15 17.5 15 15 16.1 15 17.5zM12.5 20C13.9 20 15 21.1 15 22.5S13.9 25 12.5 25 10 23.9 10 22.5 11.1 20 12.5 20z"/>
                      </svg>
                    </div>
                    
                    {/* Airbnb */}
                    <div className="flex items-center justify-center h-12 w-32 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#FF5A5F" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                      </svg>
                    </div>
                    
                    {/* Spotify */}
                    <div className="flex items-center justify-center h-8 sm:h-10 lg:h-12 w-18 sm:w-22 lg:w-28 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#1DB954" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                      </svg>
                    </div>
                    
                    {/* Stripe */}
                    <div className="flex items-center justify-center h-12 w-32 opacity-70 hover:opacity-100 transition-opacity">
                      <svg viewBox="0 0 24 24" className="h-6 sm:h-7 lg:h-8 w-auto">
                        <path fill="#6772E5" d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218 0 4.039 2.467 5.76 6.476 7.219 2.585.831 3.47 1.426 3.47 2.338 0 .914-.796 1.431-2.126 1.431-1.72 0-4.516-.924-6.378-2.168l-.9 5.555C5.683 22.905 8.764 24 12.165 24c2.535 0 4.49-.624 5.906-1.813 1.648-1.305 2.467-3.256 2.467-5.831 0-4.086-2.562-5.822-6.562-7.206zM24 16.716V0h-5.98v16.716H24z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default Hero; 