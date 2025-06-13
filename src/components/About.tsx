import React from 'react';
import { Download, Code, Database, Cloud, Zap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const About: React.FC = () => {
  const handleResumeDownload = () => {
    // Create a mock PDF download
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Hatman_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const skillIcons: Record<string, any> = {
    'Backend Development': Code,
    'Databases': Database,
    'Cloud & DevOps': Cloud,
    'Messaging': Zap,
    'Architecture': Code
  };

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-netflix-black to-netflix-gray">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 font-montserrat">
            About Me
          </h2>
          <div className="w-24 h-1 bg-netflix-red mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <div className="space-y-6">
            {portfolioData.about.bio.map((paragraph, index) => (
              <p
                key={index}
                className="text-netflix-lightgray text-lg leading-relaxed font-montserrat"
              >
                {paragraph}
              </p>
            ))}

            <button
              onClick={handleResumeDownload}
              className="inline-flex items-center bg-netflix-red hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 font-montserrat"
            >
              <Download size={20} className="mr-2" />
              Download Resume
            </button>
          </div>

          {/* Skills Section */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white mb-6 font-montserrat">
              Technical Expertise
            </h3>
            
            {Object.entries(portfolioData.about.skills).map(([category, skills]) => {
              const IconComponent = skillIcons[category] || Code;
              return (
                <div
                  key={category}
                  className="bg-netflix-gray/50 rounded-lg p-6 hover:bg-netflix-gray/70 transition-colors duration-300"
                >
                  <div className="flex items-center mb-4">
                    <IconComponent size={24} className="text-netflix-red mr-3" />
                    <h4 className="text-xl font-semibold text-white font-montserrat">
                      {category}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-netflix-red/20 text-netflix-red px-3 py-1 rounded-full text-sm font-medium font-montserrat hover:bg-netflix-red hover:text-white transition-colors duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;