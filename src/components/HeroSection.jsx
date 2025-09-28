import React, { useState, useEffect } from 'react';
import { Cloud, Rocket, Play, ArrowUpRight } from 'lucide-react';

const HeroSection = ({ darkMode }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className={`min-h-screen relative overflow-hidden ${
      darkMode 
        ? 'bg-gradient-to-br from-black via-gray-900 to-black' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'
    }`}>
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className={`absolute w-[600px] h-[600px] rounded-full blur-3xl opacity-20 ${
            darkMode ? 'bg-blue-500/20' : 'bg-blue-500/10'
          }`}
          style={{
            transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
            top: '20%',
            left: '60%'
          }}
        />
        <div 
          className={`absolute w-[400px] h-[400px] rounded-full blur-3xl opacity-15 ${
            darkMode ? 'bg-purple-500/20' : 'bg-purple-500/10'
          }`}
          style={{
            transform: `translate(${-mousePos.x}px, ${-mousePos.y}px)`,
            bottom: '30%',
            right: '70%'
          }}
        />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center min-h-[80vh]">
          {/* Left Content - 7 columns */}
          <div className="lg:col-span-7 space-y-8">
            {/* Status Badge */}
            <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-medium border ${
              darkMode 
                ? 'bg-white/5 border-white/10 text-gray-300' 
                : 'bg-black/5 border-black/10 text-gray-700'
            }`}>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Founder & Visionary Leader</span>
            </div>
            
            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className={`text-5xl lg:text-7xl font-bold tracking-tight leading-[0.9] ${
                darkMode ? 'text-white' : 'text-black'
              }`}>
                Meet{' '}
                <span className={`relative ${
                  darkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  Akhil
                  <div className={`absolute -bottom-2 left-0 w-full h-1 rounded-full ${
                    darkMode ? 'bg-blue-400/30' : 'bg-blue-600/30'
                  }`}></div>
                </span>
              </h1>
              
              <p className={`text-xl lg:text-2xl font-medium leading-relaxed ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Unleashing the Power of the Cloud.<br />
                <span className="font-semibold">Transforming Businesses with Innovation, Security & Scalability.</span>
              </p>
            </div>
            
            {/* Description */}
            <p className={`text-lg leading-relaxed max-w-2xl ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Leading Cloud InfraTech Solutions with unwavering vision and passion. 
              Building the future of digital infrastructure through breakthrough cloud technologies 
              and empowering organizations across industries.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className={`group inline-flex items-center space-x-2 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
                darkMode 
                  ? 'bg-white text-black hover:bg-gray-100' 
                  : 'bg-black text-white hover:bg-gray-800'
              }`}>
                <Rocket className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Explore Services</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
              
              <button className={`group inline-flex items-center space-x-2 px-8 py-4 rounded-xl font-semibold border transition-all duration-300 hover:scale-105 ${
                darkMode 
                  ? 'border-white/20 text-white hover:bg-white/5' 
                  : 'border-black/20 text-black hover:bg-black/5'
              }`}>
                <Play className="w-4 h-4" />
                <span>Watch Story</span>
              </button>
            </div>
            
            {/* Company Tagline */}
            <div className={`pt-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              <p className="text-sm font-medium">
                Cloud InfraTech Solutions • A Unit of Cloud Technologies Platform LLP
              </p>
            </div>
          </div>
          
          {/* Right Content - Photo Section - 5 columns */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Main Photo Container */}
              <div className={`relative rounded-3xl overflow-hidden backdrop-blur-sm border ${
                darkMode ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'
              } group hover:scale-105 transition-all duration-500`}>
                {/* Photo Area */}
                <div className="aspect-[4/5] relative">
                  {/* Replace this div with actual image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20">
                    {/* Placeholder - Replace with actual image */}
                    <img 
                      src="/images/akhil-photo.jpg" 
                      alt="Akhil - Founder & CEO"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback if image doesn't exist
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    {/* Fallback placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center" style={{display: 'none'}}>
                      <div className={`w-40 h-40 rounded-full flex items-center justify-center text-6xl font-bold ${
                        darkMode 
                          ? 'bg-gradient-to-br from-blue-400 to-purple-500 text-white' 
                          : 'bg-gradient-to-br from-blue-600 to-purple-700 text-white'
                      }`}>
                        A
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating Tech Icons */}
                  <div className="absolute top-6 right-6">
                    <div className={`w-14 h-14 rounded-xl backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                      darkMode ? 'bg-white/10' : 'bg-black/10'
                    }`}>
                      <Cloud className="w-7 h-7 text-blue-500" />
                    </div>
                  </div>
                  
                  <div className="absolute bottom-6 left-6">
                    <div className={`w-14 h-14 rounded-xl backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                      darkMode ? 'bg-white/10' : 'bg-black/10'
                    }`}>
                      <Rocket className="w-7 h-7 text-purple-500" />
                    </div>
                  </div>
                </div>
                
                {/* Info Card Overlay */}
                <div className={`absolute bottom-6 right-6 p-4 rounded-2xl backdrop-blur-md border ${
                  darkMode ? 'bg-black/60 border-white/10' : 'bg-white/60 border-black/10'
                }`}>
                  <div className="space-y-2">
                    <div className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                      Akhil
                    </div>
                    <div className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Founder & CEO
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-green-500">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span>Available for Innovation</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Quote */}
              <div className={`absolute -left-8 top-1/2 transform -translate-y-1/2 p-6 rounded-2xl backdrop-blur-md border max-w-xs ${
                darkMode ? 'bg-black/60 border-white/10' : 'bg-white/60 border-black/10'
              } hover:scale-105 transition-all duration-300`}>
                <blockquote className={`text-sm italic font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  "We never give up on our vision. From zero to one - it's been a journey of relentless innovation."
                </blockquote>
                <cite className={`text-xs mt-2 block ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  - Akhil, Founder
                </cite>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;