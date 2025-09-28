import React from 'react';
import { MapPin, Phone, Star, Globe, Mail, Cloud } from 'lucide-react';

const ContactSection = ({ darkMode }) => {
  const contactData = [
    {
      icon: MapPin,
      title: "Our Location",
      info: "T-Hub, Silpa Gram Craft Village, Madhapur, Hyderabad, Telangana 500032",
      action: "Get Directions"
    },
    {
      icon: Phone,
      title: "Call Us", 
      info: "090305 10045",
      action: "Call Now"
    },
    {
      icon: Star,
      title: "Google Reviews",
      info: "4.9/5 Rating with 12+ Reviews",
      action: "View Reviews"
    },
    {
      icon: Globe,
      title: "Business Hours",
      info: "Monday - Saturday: 9:00 AM - 6:00 PM",
      action: "Visit Us"
    }
  ];

  return (
    <section className={`py-32 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left Content */}
          <div className="space-y-10">
            <div className="space-y-6">
              <div className={`text-sm font-semibold tracking-wide uppercase ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Get In Touch
              </div>
              
              <h2 className={`text-5xl lg:text-6xl font-bold leading-tight ${
                darkMode ? 'text-white' : 'text-black'
              }`}>
                Ready to{' '}
                <span className={`${
                  darkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  Transform?
                </span>
              </h2>
              
              <p className={`text-xl leading-relaxed ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Let's discuss how Cloud InfraTech Solutions can drive your digital transformation journey with cutting-edge cloud technologies.
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-6">
              {contactData.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <div key={index} className={`group flex items-start space-x-4 p-6 rounded-2xl transition-all duration-300 hover:scale-105 ${
                    darkMode ? 'hover:bg-white/5' : 'hover:bg-black/5'
                  }`}>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                      darkMode ? 'bg-white/10' : 'bg-black/10'
                    }`}>
                      <Icon className="w-6 h-6 text-blue-500" />
                    </div>
                    <div className="flex-1">
                      <div className={`text-sm font-semibold mb-1 ${
                        darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {contact.title}
                      </div>
                      <div className={`text-base font-medium mb-2 ${
                        darkMode ? 'text-white' : 'text-black'
                      }`}>
                        {contact.info}
                      </div>
                      <button className={`text-sm font-semibold transition-colors ${
                        darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                      }`}>
                        {contact.action} →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Right Content - Contact Form */}
          <div className={`p-10 rounded-3xl border backdrop-blur-sm ${
            darkMode ? 'bg-black/50 border-white/10' : 'bg-white/80 border-gray-200'
          }`}>
            <div className="space-y-8">
              <div>
                <h3 className={`text-2xl font-bold mb-2 ${
                  darkMode ? 'text-white' : 'text-black'
                }`}>
                  Send us a Message
                </h3>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  We'll get back to you within 24 hours
                </p>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Full Name
                  </label>
                  <div className={`p-4 rounded-xl border transition-all duration-300 focus-within:scale-105 ${
                    darkMode ? 'bg-white/5 border-white/10 text-gray-300' : 'bg-black/5 border-black/10 text-gray-700'
                  }`}>
                    Your Full Name
                  </div>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Email Address
                  </label>
                  <div className={`p-4 rounded-xl border transition-all duration-300 focus-within:scale-105 ${
                    darkMode ? 'bg-white/5 border-white/10 text-gray-300' : 'bg-black/5 border-black/10 text-gray-700'
                  }`}>
                    your.email@company.com
                  </div>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Company Name
                  </label>
                  <div className={`p-4 rounded-xl border transition-all duration-300 focus-within:scale-105 ${
                    darkMode ? 'bg-white/5 border-white/10 text-gray-300' : 'bg-black/5 border-black/10 text-gray-700'
                  }`}>
                    Your Company Name
                  </div>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Project Details
                  </label>
                  <div className={`p-4 h-32 rounded-xl border transition-all duration-300 focus-within:scale-105 ${
                    darkMode ? 'bg-white/5 border-white/10 text-gray-300' : 'bg-black/5 border-black/10 text-gray-700'
                  }`}>
                    Tell us about your cloud infrastructure needs...
                  </div>
                </div>
              </div>
              
              <button className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
                darkMode ? 'bg-white text-black hover:bg-gray-100' : 'bg-black text-white hover:bg-gray-800'
              }`}>
                Send Message
              </button>
              
              <div className={`text-center pt-6 border-t ${
                darkMode ? 'border-white/10' : 'border-gray-200'
              }`}>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  🇮🇳 Trusted by businesses across India
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className={`mt-20 pt-10 border-t text-center ${
          darkMode ? 'border-white/10' : 'border-gray-200'
        }`}>
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              darkMode ? 'bg-white' : 'bg-black'
            }`}>
              <Cloud className={`w-5 h-5 ${darkMode ? 'text-black' : 'text-white'}`} />
            </div>
            <div>
              <div className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                Cloud InfraTech Solutions
              </div>
              <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                A Unit of Cloud Technologies Platform LLP
              </div>
            </div>
          </div>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            © 2025 Cloud InfraTech Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;