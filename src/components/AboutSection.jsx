import React from 'react';
import { Building, Shield, TrendingUp, Users, Eye, Heart } from 'lucide-react';

const AboutSection = ({ darkMode }) => {
  const highlights = [
    {
      icon: Building,
      title: "T-Hub Based",
      description: "Located at India's premier innovation hub in Hyderabad"
    },
    {
      icon: Shield,
      title: "Security First",
      description: "Data privacy and protection at the core of everything we do"
    },
    {
      icon: TrendingUp,
      title: "Growth Journey",
      description: "From startup vision to industry leadership and recognition"
    },
    {
      icon: Users,
      title: "Trusted Partner",
      description: "Empowering businesses across multiple industries"
    }
  ];

  return (
    <section className={`py-32 ${darkMode ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-10">
            <div className="space-y-6">
              <div className={`text-sm font-semibold tracking-wide uppercase ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                About Our Company
              </div>
              
              <h2 className={`text-5xl lg:text-6xl font-bold leading-tight ${
                darkMode ? 'text-white' : 'text-black'
              }`}>
                Cloud InfraTech{' '}
                <span className={`${
                  darkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  Solutions
                </span>
              </h2>
              
              <p className={`text-xl font-medium ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                A Unit of Cloud Technologies Platform LLP
              </p>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-6">
                <h3 className={`text-3xl font-bold ${
                  darkMode ? 'text-white' : 'text-black'
                }`}>
                  Unleashing the Power of Innovation
                </h3>
                
                <div className="space-y-6 text-lg leading-relaxed">
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    At Cloud Technologies, we believe in using breakthrough technology to empower businesses of all shapes and sizes. 
                    We specialize in cloud technologies, offering innovative solutions designed to transform and streamline operations.
                  </p>
                  
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Our core strength lies in providing robust cloud infrastructure solutions. We understand how crucial data is to your business, 
                    which is why our futuristic cloud infrastructures ensure your data is secure, accessible, and drives quick decision-making.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Vision & Mission Cards */}
            <div className="grid grid-cols-1 gap-6">
              <div className={`group p-8 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
                darkMode ? 'bg-white/5 border-white/10 hover:border-blue-500/30' : 'bg-blue-50/50 border-blue-200 hover:border-blue-400'
              }`}>
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl group-hover:scale-110 transition-transform">
                    <Eye className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                      Our Vision
                    </h4>
                    <p className={`leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      To be the leading cloud technology partner, transforming businesses through innovative, secure, and scalable solutions that drive global digital transformation.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className={`group p-8 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
                darkMode ? 'bg-white/5 border-white/10 hover:border-purple-500/30' : 'bg-purple-50/50 border-purple-200 hover:border-purple-400'
              }`}>
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl group-hover:scale-110 transition-transform">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                      Our Mission
                    </h4>
                    <p className={`leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Empowering organizations with breakthrough cloud technologies that drive growth, innovation, and sustainable digital transformation across all industries.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Content - Highlights */}
          <div className="space-y-8">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className={`group relative p-8 rounded-2xl border backdrop-blur-sm transition-all duration-500 hover:scale-105 ${
                  darkMode 
                    ? 'bg-white/5 border-white/10 hover:border-white/20' 
                    : 'bg-gray-50/80 border-gray-200 hover:shadow-xl hover:border-gray-300'
                }`}>
                  <div className="flex items-center space-x-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 ${
                      index % 2 === 0
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500' 
                        : 'bg-gradient-to-r from-purple-500 to-pink-500'
                    }`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                        {item.title}
                      </h4>
                      <p className={`leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Quote Section */}
        <div className={`mt-24 text-center p-16 rounded-[3rem] backdrop-blur-sm border ${
          darkMode ? 'bg-gradient-to-r from-gray-800/50 to-gray-700/50 border-white/10' : 'bg-gradient-to-r from-blue-50/80 to-purple-50/80 border-gray-200'
        }`}>
          <blockquote className={`text-3xl font-bold italic mb-8 leading-relaxed ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
            "The startup life isn't always glamorous, but the impact we create makes it all worthwhile. We never give up on our vision."
          </blockquote>
          <cite className={`text-xl font-black ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            — Akhil, Founder & CEO
          </cite>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;