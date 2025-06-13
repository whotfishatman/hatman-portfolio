import React from 'react';
import { Calendar, Users, TrendingUp } from 'lucide-react';
import ScrollableRow from './ScrollableRow';
import { portfolioData } from '../data/portfolioData';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-16 bg-netflix-black">
      <ScrollableRow title="Professional Experience">
        {portfolioData.experience.map((exp) => (
          <div
            key={exp.id}
            className="flex-shrink-0 bg-gradient-to-br from-netflix-gray to-netflix-gray/80 rounded-lg p-6 w-80 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl group cursor-pointer"
          >
            <div className="mb-4">
              <h3 className="text-xl font-bold text-white mb-2 font-montserrat group-hover:text-netflix-red transition-colors duration-300">
                {exp.role}
              </h3>
              <h4 className="text-lg font-semibold text-netflix-lightgray mb-2 font-montserrat">
                {exp.company}
              </h4>
              <div className="flex items-center text-netflix-lightgray/80 text-sm mb-4 font-montserrat">
                <Calendar size={16} className="mr-2" />
                {exp.period}
              </div>
            </div>

            <p className="text-netflix-lightgray text-sm mb-4 leading-relaxed font-montserrat">
              {exp.description}
            </p>

            <div className="mb-4">
              <h5 className="text-white font-semibold mb-2 flex items-center font-montserrat">
                <TrendingUp size={16} className="mr-2 text-netflix-red" />
                Key Achievements
              </h5>
              <ul className="text-netflix-lightgray text-sm space-y-1 font-montserrat">
                {exp.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-netflix-red mr-2">•</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {exp.tech.map((tech, index) => (
                <span
                  key={index}
                  className="bg-netflix-red/20 text-netflix-red px-2 py-1 rounded text-xs font-medium font-montserrat group-hover:bg-netflix-red group-hover:text-white transition-colors duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </ScrollableRow>
    </section>
  );
};

export default Experience;