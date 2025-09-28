import React from 'react';
import { Brain, Cloud, Briefcase, ArrowUpRight } from 'lucide-react';

const ServicesSection = ({ darkMode }) => {
  const services = [
    {
      icon: Brain,
      title: "CITS",
      subtitle: "Cloud InfraTech Talent Solutions",
      description: "Focused on skill development, training, and manpower acquisition. Helping businesses acquire the right talent and empowering individuals with future-ready skills.",
      features: [
        "Comprehensive Skill Development Programs",
        "Strategic Talent Acquisition Services", 
        "Professional Training & Certification",
        "Future-Ready Technology Skills"
      ],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Cloud,
      title: "Cloud Services",
      subtitle: "Infrastructure & Computing Solutions",
      description: "Delivering secure, private, and high-performance cloud infrastructure with an emphasis on data privacy, security, and reliability.",
      features: [
        "Secure Cloud Infrastructure Setup",
        "Advanced Data Privacy Protection", 
        "High-Performance Computing Solutions",
        "24/7 Reliability & Support"
      ],
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Briefcase,
      title: "Projects & Innovation",
      subtitle: "Strategic Digital Transformation",
      description: "Dedicated to collaborations, MoUs, and innovative projects that transform industries like BFSI, healthcare, and education with futuristic solutions.",
      features: [
        "Strategic Business Collaborations",
        "Industry-Specific Transformation", 
        "Cutting-Edge Digital Innovation",
        "Future-Focused Technology Solutions"
      ],
      gradient: "from-emerald-500 to-teal-500"
    }
  ];
  
  return (
    <section className={`py-32 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className={`text-sm font-semibold tracking-wide uppercase mb-6 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Our Core Services
          </div>
          
          <h2 className={`text-5xl lg:text-6xl font-bold mb-8 ${
            darkMode ? 'text-white' : 'text-black'
          }`}>
            Comprehensive{' '}
            <span className={`${
              darkMode ? 'text-purple-400' : 'text-purple-600'
            }`}>
              Solutions
            </span>
          </h2>
          
          <p className={`text-xl max-w-3xl mx-auto leading-relaxed ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Three core pillars driving digital transformation and business growth across industries
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            
            return (
              <div key={index} className={`group relative overflow-hidden rounded-3xl border transition-all duration-700 hover:scale-105 ${
                darkMode ? 'bg-black/50 border-white/10 hover:border-white/20' : 'bg-white/80 border-gray-200 hover:border-gray-300 hover:shadow-2xl'
              }`}>
                {/* Gradient Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-700`}></div>
                
                <div className="relative p-10 space-y-8">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-4">
                    <div>
                      <h3 className={`text-2xl font-bold mb-2 ${
                        darkMode ? 'text-white' : 'text-gray-800'
                      }`}>
                        {service.title}
                      </h3>
                      <p className={`text-sm font-semibold tracking-wide ${
                        darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {service.subtitle}
                      </p>
                    </div>
                    
                    <p className={`text-base leading-relaxed ${
                      darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {service.description}
                    </p>
                  </div>
                  
                  {/* Features */}
                  <div className="space-y-3">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full mt-2 bg-gradient-to-r ${service.gradient}`}></div>
                        <span className={`text-sm leading-relaxed ${
                          darkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  {/* CTA Button */}
                  <button className={`group/btn w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-semibold transition-all duration-300 border-2 hover:scale-105 ${
                    darkMode 
                      ? 'border-white/20 text-white hover:bg-white/5 hover:border-white/40'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
                  }`}>
                    <span>Learn More</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;