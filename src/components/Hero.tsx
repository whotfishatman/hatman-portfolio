import React from 'react';
import { ChevronDown } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Hero: React.FC = () => {
  const scrollToNextSection = () => {
    const nextSection = document.getElementById('tech-stack');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-netflix-black via-netflix-gray to-netflix-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-netflix-red/20 to-transparent animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-netflix-red/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-8 max-w-4xl mx-auto">
        <div className="animate-slide-up">
          <h1 className="text-6xl sm:text-8xl font-black text-white mb-4 font-montserrat tracking-tight">
            {portfolioData.hero.name}
          </h1>
          <h2 className="text-2xl sm:text-4xl font-medium text-netflix-lightgray mb-6 font-montserrat">
            {portfolioData.hero.title}
          </h2>
          <p className="text-lg sm:text-xl text-netflix-lightgray mb-8 max-w-2xl mx-auto leading-relaxed font-montserrat">
            {portfolioData.hero.tagline}
          </p>
          <p className="text-base sm:text-lg text-netflix-lightgray/80 mb-12 font-montserrat">
            {portfolioData.hero.bio}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-netflix-red hover:bg-red-700 text-white px-8 py-3 rounded-md font-semibold text-lg transition-all duration-300 transform hover:scale-105 font-montserrat"
          >
            View My Work
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-2 border-white text-white hover:bg-white hover:text-netflix-black px-8 py-3 rounded-md font-semibold text-lg transition-all duration-300 transform hover:scale-105 font-montserrat"
          >
            Get In Touch
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNextSection}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 hover:text-white transition-colors duration-300 animate-bounce"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
};

export default Hero;