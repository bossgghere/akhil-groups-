import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';

function App() {
  const [activeSection, setActiveSection] = useState('Home');
  const [isMobile, setIsMobile] = useState(false);
  const [darkMode, setDarkMode] = useState(false); // Start in light mode
  
  const renderSection = () => {
    switch(activeSection) {
      case 'Home':
        return <HeroSection darkMode={darkMode} />;
      case 'About':
        return <AboutSection darkMode={darkMode} />;
      case 'Services':
        return <ServicesSection darkMode={darkMode} />;
      case 'Gallery':
        return <GallerySection darkMode={darkMode} />;
      case 'Contact':
        return <ContactSection darkMode={darkMode} />;
      default:
        return <HeroSection darkMode={darkMode} />; // Default to Hero
    }
  };
  
  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      darkMode ? 'bg-black text-white' : 'bg-white text-black'
    }`}>
      <Header 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        isMobile={isMobile}
        setIsMobile={setIsMobile}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      {renderSection()}
    </div>
  );
}

export default App;