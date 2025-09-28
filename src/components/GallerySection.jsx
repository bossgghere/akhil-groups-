import React from 'react';
import { Calendar, ArrowUpRight, Award, Users, Building, BookOpen } from 'lucide-react';

const GallerySection = ({ darkMode }) => {
  const releases = [
    {
      date: "June 2025",
      title: "From Zero to One - Our Startup Journey",
      description: "The startup life isn't always glamorous. There are setbacks, challenges, and moments when you question everything. But seeing the impact we're making makes it all worthwhile & WE NEVER GIVE UP ON OUR VISION!",
      tag: "Company Milestone",
      icon: Award,
      color: "blue"
    },
    {
      date: "May 2025", 
      title: "Strategic Partnership with Telangana Higher Education Council",
      description: "It was a pleasure and honor meeting with Prof. BalaKista Reddy Sir, Chairman of the Telangana Higher Education Council. We had an inspiring discussion around our vision for innovation in higher education.",
      tag: "Strategic Partnership",
      icon: Building,
      color: "purple"
    },
    {
      date: "May 2025",
      title: "Strategic MoU with Fly Infotech Solutions",
      description: "Fly Infotech Solutions Pvt. Ltd. and Cloud Technologies Platform LLP. Sign Strategic MoU to Drive Technological Advancement in BFSI & healthcare sectors with initial pilot projects already being scoped.",
      tag: "Business Collaboration",
      icon: Users,
      color: "emerald"
    },
    {
      date: "January 2025",
      title: "Innovation Partnership with Annie Besant Women's College",
      description: "Memorandum of Understanding between Cloud Technologies Platform LLP. & Annie Besant Women's College to promote innovation, collaboration, and shared commitment for social impact and educational excellence.",
      tag: "Education Partnership",
      icon: BookOpen,
      color: "orange"
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: {
        bg: darkMode ? 'bg-blue-500/20' : 'bg-blue-100',
        text: darkMode ? 'text-blue-400' : 'text-blue-600',
        border: darkMode ? 'border-blue-500/30' : 'border-blue-200'
      },
      purple: {
        bg: darkMode ? 'bg-purple-500/20' : 'bg-purple-100',
        text: darkMode ? 'text-purple-400' : 'text-purple-600',
        border: darkMode ? 'border-purple-500/30' : 'border-purple-200'
      },
      emerald: {
        bg: darkMode ? 'bg-emerald-500/20' : 'bg-emerald-100',
        text: darkMode ? 'text-emerald-400' : 'text-emerald-600',
        border: darkMode ? 'border-emerald-500/30' : 'border-emerald-200'
      },
      orange: {
        bg: darkMode ? 'bg-orange-500/20' : 'bg-orange-100',
        text: darkMode ? 'text-orange-400' : 'text-orange-600',
        border: darkMode ? 'border-orange-500/30' : 'border-orange-200'
      }
    };
    return colors[color] || colors.blue;
  };
  
  return (
    <section className={`py-32 ${darkMode ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className={`text-sm font-semibold tracking-wide uppercase mb-6 ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Recent Updates & Achievements
          </div>
          
          <h2 className={`text-5xl lg:text-6xl font-bold mb-8 ${
            darkMode ? 'text-white' : 'text-black'
          }`}>
            Latest{' '}
            <span className={`${
              darkMode ? 'text-emerald-400' : 'text-emerald-600'
            }`}>
              Milestones
            </span>
          </h2>
          
          <p className={`text-xl max-w-3xl mx-auto leading-relaxed ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Stay updated with our partnerships, collaborations, and breakthrough achievements
          </p>
        </div>
        
        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 opacity-30"></div>
          
          {/* Timeline Items */}
          <div className="space-y-16">
            {releases.map((release, index) => {
              const Icon = release.icon;
              const colorClasses = getColorClasses(release.color);
              
              return (
                <div key={index} className="relative flex items-start space-x-8">
                  {/* Timeline Dot */}
                  <div className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center shadow-xl ${colorClasses.bg} ${colorClasses.border} border-2`}>
                    <Icon className={`w-8 h-8 ${colorClasses.text}`} />
                  </div>
                  
                  {/* Content Card */}
                  <div className={`flex-1 group cursor-pointer transition-all duration-500 hover:scale-105`}>
                    <div className={`p-8 rounded-3xl border backdrop-blur-sm ${
                      darkMode 
                        ? 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10' 
                        : 'bg-white/80 border-gray-200 hover:shadow-2xl hover:border-gray-300'
                    }`}>
                      {/* Header */}
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center space-x-4">
                          <span className={`text-sm font-semibold tracking-wide ${
                            darkMode ? 'text-gray-400' : 'text-gray-600'
                          }`}>
                            {release.date}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${colorClasses.bg} ${colorClasses.text} border ${colorClasses.border}`}>
                            {release.tag}
                          </span>
                        </div>
                        <ArrowUpRight className={`w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity ${
                          darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`} />
                      </div>
                      
                      {/* Content */}
                      <div className="space-y-4">
                        <h3 className={`text-2xl font-bold leading-tight ${
                          darkMode ? 'text-white' : 'text-gray-800'
                        }`}>
                          {release.title}
                        </h3>
                        
                        <p className={`text-base leading-relaxed ${
                          darkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          {release.description}
                        </p>
                        
                        <div className={`inline-flex items-center space-x-2 text-sm font-semibold ${colorClasses.text} group-hover:space-x-3 transition-all`}>
                          <span>Read More</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Call to Action */}
        <div className="text-center mt-20">
          <div className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full border transition-all duration-300 hover:scale-105 ${
            darkMode 
              ? 'border-white/20 text-white hover:bg-white/5' 
              : 'border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}>
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">Stay tuned for more updates</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;