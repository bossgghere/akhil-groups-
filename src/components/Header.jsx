import React, { useState, useEffect } from 'react';
import { Cloud, Menu, X, Sparkles, Heart, Rocket, Award, Mail } from 'lucide-react';

const Header = ({ activeSection, setActiveSection, isMobile, setIsMobile, darkMode, setDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);
  
  const navItems = [
    { name: 'Home', icon: Sparkles },
    { name: 'About', icon: Heart },
    { name: 'Services', icon: Rocket },
    { name: 'Gallery', icon: Award },
    { name: 'Contact', icon: Mail }
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-700 ${
      scrolled 
        ? darkMode 
          ? 'bg-black/80 backdrop-blur-2xl border-b border-white/5' 
          : 'bg-white/80 backdrop-blur-2xl border-b border-black/5'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className={`w-10 h-10 rounded-xl transition-all duration-500 group-hover:scale-110 ${
                darkMode ? 'bg-white' : 'bg-black'
              }`}>
                <div className={`w-full h-full rounded-xl flex items-center justify-center ${
                  darkMode ? 'text-black' : 'text-white'
                }`}>
                  <Cloud className="w-5 h-5" />
                </div>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
            <div>
              <span className={`text-lg font-bold tracking-tight ${
                darkMode ? 'text-white' : 'text-black'
              }`}>
                CloudInfraTech
              </span>
              <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Solutions
              </div>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveSection(item.name)}
                  className={`group flex items-center space-x-2 px-5 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 ${
                    activeSection === item.name
                      ? darkMode ? 'bg-white/15 text-white' : 'bg-black/8 text-black'
                      : darkMode ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-black hover:bg-black/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-10 h-10 rounded-xl transition-all duration-300 flex items-center justify-center hover:scale-110 ${
                darkMode ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'
              }`}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            
            {/* CTA Button */}
            <button className={`hidden md:flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105 ${
              darkMode ? 'bg-white text-black hover:bg-gray-100' : 'bg-black text-white hover:bg-gray-800'
            }`}>
              <Mail className="w-4 h-4" />
              <span>Contact Us</span>
            </button>
            
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-xl"
              onClick={() => setIsMobile(!isMobile)}
            >
              {isMobile ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobile && (
          <div className={`lg:hidden absolute top-full left-6 right-6 mt-2 rounded-2xl border backdrop-blur-2xl ${
            darkMode ? 'bg-black/95 border-white/10' : 'bg-white/95 border-black/10'
          } shadow-2xl`}>
            <div className="p-6 space-y-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      setActiveSection(item.name);
                      setIsMobile(false);
                    }}
                    className={`flex items-center space-x-3 w-full px-4 py-3 text-base font-medium rounded-xl transition-all ${
                      activeSection === item.name 
                        ? darkMode ? 'bg-white/15 text-white' : 'bg-black/8 text-black'
                        : darkMode ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-black hover:bg-black/5'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;