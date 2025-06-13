import React from 'react';
import ScrollableRow from './ScrollableRow';
import { portfolioData } from '../data/portfolioData';

const TechStack: React.FC = () => {
  return (
    <section id="tech-stack" className="py-16 bg-netflix-black">
      <ScrollableRow title="Tech Stack">
        {portfolioData.techStack.map((tech, index) => (
          <div
            key={index}
            className="flex-shrink-0 bg-netflix-gray hover:bg-netflix-gray/80 rounded-lg p-6 w-64 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl group cursor-pointer"
          >
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
              {tech.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3 font-montserrat">
              {tech.name}
            </h3>
            <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
              <div
                className="bg-gradient-to-r from-netflix-red to-red-400 h-2 rounded-full transition-all duration-500 group-hover:from-red-400 group-hover:to-netflix-red"
                style={{ width: `${tech.level}%` }}
              ></div>
            </div>
            <p className="text-netflix-lightgray text-sm font-montserrat">
              {tech.level}% Proficiency
            </p>
          </div>
        ))}
      </ScrollableRow>
    </section>
  );
};

export default TechStack;